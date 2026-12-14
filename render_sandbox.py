"""Run submitted course code in a short-lived, network-isolated Render sandbox."""

import json
import os
import sys

from render import Render
from render.sandbox import SandboxExecExit, SandboxExecOutput


MAX_OUTPUT = 20_000


def append_limited(target: list[str], value: str, size: int) -> int:
    remaining = MAX_OUTPUT - size
    if remaining <= 0:
        return size
    piece = value[:remaining]
    target.append(piece)
    return size + len(piece)


def main() -> int:
    if len(sys.argv) != 3 or sys.argv[1] not in {"csharp", "python"}:
        print("Invalid runner arguments", file=sys.stderr)
        return 2

    language, source_path = sys.argv[1], sys.argv[2]
    required = ("RENDER_API_KEY", "RENDER_WORKSPACE_ID", "RENDER_SANDBOX_GROUP_ID", "RENDER_SANDBOX_IMAGE")
    if any(not os.environ.get(key) for key in required):
        print("Render sandbox settings are incomplete", file=sys.stderr)
        return 2

    client = Render(owner_id=os.environ["RENDER_WORKSPACE_ID"])
    sandbox = None
    stdout: list[str] = []
    stderr: list[str] = []
    stdout_size = stderr_size = 0
    exit_code = 1
    try:
        sandbox = client.sandboxes.create(
            owner_id=os.environ["RENDER_WORKSPACE_ID"],
            sandbox_group_id=os.environ["RENDER_SANDBOX_GROUP_ID"],
            image=os.environ["RENDER_SANDBOX_IMAGE"],
            name="kod-akademisi-run",
            plan="1c-2g",
            timeout_seconds=60,
            idle_timeout_seconds=300,
            network_policy="deny-all",
            wait=True,
        )
        remote_path = "/root/kod.py" if language == "python" else "/root/kod.csx"
        client.sandboxes.copy_to(sandbox.id, source_path, remote_path)
        command = (
            "timeout --signal=KILL 8s python3 -I /root/kod.py"
            if language == "python"
            else "timeout --signal=KILL 8s dotnet /runner/Runner.dll /root/kod.csx"
        )
        for event in client.sandboxes.exec(sandbox.id, command):
            if isinstance(event, SandboxExecOutput):
                if event.stream == "stdout":
                    stdout_size = append_limited(stdout, event.data, stdout_size)
                else:
                    stderr_size = append_limited(stderr, event.data, stderr_size)
            elif isinstance(event, SandboxExecExit):
                exit_code = event.exit_code
    finally:
        if sandbox is not None:
            try:
                client.sandboxes.terminate(sandbox.id)
            except Exception:
                pass

    if stdout_size >= MAX_OUTPUT:
        stdout.append("\n[Çıktı 20.000 karakterde sınırlandı]")
    if stderr_size >= MAX_OUTPUT:
        stderr.append("\n[Hata çıktısı 20.000 karakterde sınırlandı]")
    if exit_code == 124 or exit_code == 137:
        stderr.append("Kodun 8 saniyelik çalışma sınırını aştı.")
        exit_code = 124
    print(json.dumps({"exitCode": exit_code, "stdout": "".join(stdout), "stderr": "".join(stderr)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"Render sandbox error: {type(exc).__name__}: {exc}", file=sys.stderr)
        raise SystemExit(1)

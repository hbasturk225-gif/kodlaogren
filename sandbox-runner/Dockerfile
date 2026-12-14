FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY sandbox-runner/Runner.csproj ./Runner.csproj
RUN dotnet restore Runner.csproj
COPY sandbox-runner/Program.cs ./Program.cs
RUN dotnet publish Runner.csproj -c Release -o /runner --no-restore

FROM mcr.microsoft.com/dotnet/sdk:10.0
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 coreutils util-linux \
    && rm -rf /var/lib/apt/lists/*
COPY --from=build /runner /runner
WORKDIR /root

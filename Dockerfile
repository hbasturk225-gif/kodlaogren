FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY CSharpOgrenmePlatformu.csproj ./
RUN dotnet restore CSharpOgrenmePlatformu.csproj

COPY . ./
RUN dotnet publish CSharpOgrenmePlatformu.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
ENV ASPNETCORE_HTTP_PORTS=10000 \
    PORT=10000 \
    ASPNETCORE_ENVIRONMENT=Production

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 python-is-python3 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=build /app/publish ./
EXPOSE 10000
USER app
ENTRYPOINT ["dotnet", "CSharpOgrenmePlatformu.dll"]

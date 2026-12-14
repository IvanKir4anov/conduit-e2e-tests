# Based on the pinned upstream Dockerfile. Remove this override once upstream
# ships a patched Microsoft.Bcl.Cryptography (GHSA-jhxf-6qff-p2jg).
FROM mcr.microsoft.com/dotnet/sdk:10.0.403 AS build
WORKDIR /src
COPY --from=upstream / .
COPY crypto.patch /tmp/crypto.patch
RUN git apply /tmp/crypto.patch
RUN dotnet restore Conduit.slnx --locked-mode \
    && dotnet run --project build/build.csproj --no-restore -- publish --check-format

FROM mcr.microsoft.com/dotnet/aspnet:10.0.14 AS base

WORKDIR /app
COPY --from=build /src/publish .
RUN mkdir /data && chown app:app /data
ENV Database__Provider=sqlite \
    ConnectionStrings__Conduit="Data Source=/data/realworld.db"
USER app
EXPOSE 8080

ENTRYPOINT ["dotnet", "Conduit.dll"]

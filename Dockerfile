FROM node:22-alpine

WORKDIR /app
COPY bridge.mjs ./

ENV PRIVATEBYTE_MCP_URL=https://mcp.privatebyte.com
ENTRYPOINT ["node", "/app/bridge.mjs"]

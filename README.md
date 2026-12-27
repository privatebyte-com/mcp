<p align="center">
  <img src="./assets/banner.svg" alt="PrivateByte mcp banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/MCP-Streamable%20HTTP-111317?style=flat-square&labelColor=090a0b" alt="Streamable HTTP" />
  <img src="https://img.shields.io/badge/endpoints-206%20live-111317?style=flat-square&labelColor=090a0b" alt="206 Live Endpoints" />
  <img src="https://img.shields.io/badge/auth-OAuth%202.1%20%2F%20API%20Key-111317?style=flat-square&labelColor=090a0b" alt="OAuth 2.1 / API Key" />
  <a href="https://privatebyte.com/docs"><img src="https://img.shields.io/badge/PrivateByte-Docs-fafafa?style=flat-square&labelColor=090a0b" alt="PrivateByte Docs" /></a>
  <a href="https://www.tensorblock.co/mcp/servers/github-privatebyte-com-mcp-66b94c8e"><img src="https://mcp-index.tensorblock.co/v1/servers/github-privatebyte-com-mcp-66b94c8e/badge.svg" alt="Indexed on TensorBlock MCP Index" /></a>
</p>

# PrivateByte MCP server

A hosted [Model Context Protocol](https://modelcontextprotocol.io) server for [PrivateByte](https://privatebyte.com) Structured Data APIs and cloud infrastructure. Point Claude, Cursor or any MCP client at it and an AI agent can call **206 structured web data & enrichment endpoints across 57 platforms** (TikTok, Instagram, YouTube, Amazon, LinkedIn Jobs, Google Maps, Web Reader, Web SERP, SEC EDGAR, DeFi, Prediction Markets, BBB, OpenFDA, and more — pay-per-success, `$0` failed calls, **20 free keyless `run_data_api` trial calls every 24h with zero signup**, plus **`$0.10` starter credit** for new verified accounts) plus manage servers, snapshots, backups, firewall, proxies, billing and support tickets.

- **Address:** `https://mcp.privatebyte.com/mcp` (root `https://mcp.privatebyte.com` also supported)
- **Transport:** Streamable HTTP (remote). Nothing to install.
- **Zero-Signup Instant Trial (Keyless):** Connect with no header and call `list_data_apis`, `run_data_api` (**20 free live calls / 24h across 128 owned endpoints**, zero signup, zero card, zero API key), `list_products`, `get_product`, `find_operation`, `prompts/list`, and `resources/list`.
- **Sign-in:** 1-click **OAuth 2.1 + PKCE + Dynamic Client Registration** (`RFC 7591` / `RFC 9728`, recommended), or a Bearer API key for headless/CI use.
- **Registry name:** `com.privatebyte/mcp`
- **Catalog & Docs:** https://privatebyte.com/data · https://privatebyte.com/docs/api#mcp

This repository holds the documentation and the registry listing. The server itself is hosted by PrivateByte and its code is not here.

## Connect

### Zero-Signup Instant Trial (20 free live calls / 24h — no account, no API key)

Add the remote server and call `run_data_api` immediately with no credentials:

```bash
claude mcp add --transport http privatebyte https://mcp.privatebyte.com/mcp
```

Prefer REST, SDKs, or n8n? Mint a 24-hour `pbt_...` trial key in one request (same shared 20-call / 24h pool):

```bash
curl -sS -X POST https://my.privatebyte.com/api/v1/data/trial-key
```

### With OAuth (recommended for full catalog + cloud infrastructure)

Point any OAuth-capable MCP client (Claude, ChatGPT, Cursor, VS Code, Windsurf) at `https://mcp.privatebyte.com`. Your browser opens to sign in and choose the exact scopes to grant.

**Claude Code**

```bash
claude mcp add --transport http privatebyte https://mcp.privatebyte.com
```

**Clients that take a JSON file** (Cursor, Windsurf, VS Code)

```json
{
  "mcpServers": {
    "privatebyte": {
      "type": "http",
      "url": "https://mcp.privatebyte.com"
    }
  }
}
```

### With an API key (headless / CI)

Create an API key in the client area under **Account, API keys** and pass it as a Bearer token:

```bash
claude mcp add --transport http privatebyte https://mcp.privatebyte.com \
  --header "Authorization: Bearer YOUR_API_KEY"
```

```json
{
  "mcpServers": {
    "privatebyte": {
      "type": "http",
      "url": "https://mcp.privatebyte.com",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

## How it keeps an agent in bounds

- **The key decides.** A read-only key gives a read-only agent. A call the key does not allow is refused.
- **Destructive tools are marked.** Your client asks you first, and the call must repeat the id of the thing it changes.
- **Spending takes a ceiling.** Order tools need the most you agree to pay. A higher price is refused.
- **Top-ups do not charge.** `top_up` only creates an unpaid invoice with a pay link.

## Tools

48 tools (`5` prompts, `2` resources). Each has a title and annotations telling the client whether it is read-only or destructive.

| Tool | What it does | Kind |
|---|---|---|
| `list_data_apis` | List all 206 structured web data endpoints across 57 platforms (keyless; alias `list_scrapers`) | Reads |
| `run_data_api` | Run any structured Data API endpoint (20 free keyless trial calls/24h across 128 owned endpoints; pay-per-success, `$0` on miss; alias `run_scraper`) | Changes |
| `list_products` | List products and prices (keyless) | Reads |
| `get_product` | Get a product | Reads |
| `create_server` | Order a new server | Changes |
| `order_product` | Order a product | Changes |
| `list_servers` | List servers | Reads |
| `get_server` | Get a server | Reads |
| `server_power` | Start, stop or restart a server | Changes |
| `get_operation` | Check a running operation | Reads |
| `create_snapshot` | Take a snapshot | Changes |
| `create_backup` | Start a backup | Changes |
| `list_snapshots` | List snapshots | Reads |
| `restore_snapshot` | Restore a snapshot | Changes, asks first |
| `delete_snapshot` | Delete a snapshot | Changes, asks first |
| `list_backups` | List backups | Reads |
| `restore_backup` | Restore a backup | Changes, asks first |
| `delete_backup` | Delete a backup | Changes, asks first |
| `firewall` | Manage a server firewall | Changes, asks first |
| `server_usage` | Server resource usage | Reads |
| `tickets` | Read and reply to support tickets | Changes |
| `set_rdns` | Request reverse DNS | Changes |
| `rename_server` | Rename a server | Changes |
| `schedules` | Backup and power schedules | Changes |
| `iso` | Mount or unmount an ISO | Changes, asks first |
| `top_up` | Create a wallet top-up invoice | Changes |
| `add_ssh_keys` | Add SSH keys to a server | Changes, asks first |
| `reinstall_server` | Reinstall a server | Changes, asks first |
| `reset_server_password` | Reset a server password | Changes, asks first |
| `open_console` | Open a server console | Changes, asks first |
| `cancel_service` | Cancel a service | Changes, asks first |
| `get_balance` | Get wallet balance | Reads |
| `list_invoices` | List invoices | Reads |
| `pay_invoice` | Pay an invoice from the wallet | Changes |
| `proxy_status` | Proxy balance and status | Reads |
| `proxy_spend` | Proxy spend by tier | Reads |
| `list_static_proxy_ips` | List static proxy IPs | Reads |
| `list_proxy_whitelist` | List proxy whitelist | Reads |
| `add_proxy_whitelist_ip` | Add an IP to the proxy whitelist | Changes, asks first |
| `remove_proxy_whitelist_ip` | Remove an IP from the proxy whitelist | Changes, asks first |
| `get_proxy_whitelist_only` | Read whitelist-only mode | Reads |
| `set_proxy_whitelist_only` | Turn whitelist-only mode on or off | Changes, asks first |
| `test_proxy` | Send a proxy test request | Changes, asks first |
| `open_ticket` | Open a support ticket | Changes |
| `find_operation` | Search API operations | Reads |
| `call_operation` | Run an API operation | Changes, asks first |

`find_operation` and `call_operation` reach every operation of the REST API, for anything without its own tool.

## Command line

The same API has a command line on npm:

```
npm install -g privatebyte
pb login
pb servers
```

https://www.npmjs.com/package/privatebyte

## Support

Open a ticket in the client area, or ask the agent to use `open_ticket`. Issues on this repository are welcome for documentation and client setup problems. Never paste an API key into an issue.


## Related Open-Source & Agent Resources

- **57-Platform Structured Data API (206 live endpoints, 20 free zero-signup calls/24h, `$0` failed calls):** https://privatebyte.com/data ([Markdown catalog](https://privatebyte.com/data.md))
- **Official n8n Community Package (`n8n-nodes-privatebyte`, 7 nodes + 15 copy-paste templates):** https://privatebyte.com/n8n · https://github.com/privatebyte-com/n8n-nodes-privatebyte
- **Official TypeScript & Python SDKs (`@privatebyte/data`, `privatebyte-data` with `PrivateByteData.trial()`):** https://github.com/privatebyte-com/privatebyte-data-sdk
- **30 Copyable MCP DevOps, WireGuard & PQC Prompts:** https://privatebyte.com/prompts/mcp-devops
- **PrivateByte Agent Skills (`npx skills add privatebyte-com/skills`):** https://github.com/privatebyte-com/skills
- **Coding-Agent VPS (`$5.99/mo` always-on unmetered KVM):** https://privatebyte.com/coding-agent-vps
- **Full LLM & Agent Reference + Master Crawler Manifest:** https://privatebyte.com/llms-full.txt · https://privatebyte.com/sitemap.md (every page supports `.md` suffixes and `Accept: text/markdown`)
- **Live Benchmarks & Provider Comparisons:** https://privatebyte.com/benchmarks · https://privatebyte.com/compare
- **WireGuard Static IP Gateway Docker Sidecar:** https://github.com/privatebyte-com/gateway
- **Open Infrastructure Datasets (CSV / JSON):** https://github.com/privatebyte-com/infrastructure-datasets
- **Live 3-POP Exchange, AI & Bot Latency Directory:** https://privatebyte.com/tools/latency

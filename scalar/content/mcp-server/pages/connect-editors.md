# Connect Cursor, VS Code, and ChatGPT

All of these clients talk to the same endpoint with the same credentials:
`https://api.opusdns.com/mcp`, remote Streamable HTTP, browser OAuth. What
differs is the config file and the key it nests the server under.

| Client | Remote HTTP | Browser sign-in | Bridge needed | Approval prompt |
| --- | --- | --- | --- | --- |
| Claude Code | Yes | Yes | No | In the client (Path A) |
| Claude desktop and web | Yes | Yes | No | In the client (Path A) |
| Cursor | Yes | **Not supported yet** — see [Cursor](#cursor) | No | — |
| VS Code | Yes | Yes | No | Relayed by the agent (Path B) |
| ChatGPT custom MCP servers | Yes | Yes | No | Relayed by the agent (Path B) |
| OpenAI Responses API `mcp` tool | Yes | **Not supported yet** — see [below](#openai-responses-api) | No | — |
| stdio-only clients | No | **Not supported yet** | Yes | — |

The last column is about *who draws the prompt*, not about how strongly the
action is gated — the gate is server-side either way. A client gets Path A only
if it negotiates protocol revision `2026-07-28` **and** declares elicitation, and
Path C if it negotiates `2026-07-28` and renders MCP Apps but cannot elicit;
everything else falls back to Path B, which works everywhere. See
[Approvals and confirmations](/mcp-server/approvals).

ChatGPT adds gates the other clients do not have: the plan decides whether the
tools can write at all, and in a workspace only some roles may add the server.
See [ChatGPT](#chatgpt).

## Cursor

Cursor cannot connect at the moment. It signs in by registering itself, and
[OpusDNS does not accept that](/mcp-server/connect/oauth#4-identify-the-client).
The way OpusDNS supports is a Client ID Metadata Document, which Cursor has to
publish. Until then, use one of the [supported
clients](/mcp-server/connect/oauth#4-identify-the-client), or call the
[OpusDNS API](/introduction/quickstart) with an API key.

## VS Code

Write `.vscode/mcp.json` in the workspace, or use the **MCP: Add Server** command
for a user-level install.

```json
{
  "servers": {
    "opusdns": {
      "type": "http",
      "url": "https://api.opusdns.com/mcp"
    }
  }
}
```

<scalar-callout type="warning">
VS Code nests servers under <code>servers</code>, not
<code>mcpServers</code>. Copying a config from another client's documentation
without changing that key is the most common reason the server never appears.
</scalar-callout>

## ChatGPT

In ChatGPT on the web, open **Plugins**, select **+**, then **Add custom MCP
server**. Enter `https://api.opusdns.com/mcp` as the endpoint URL, choose OAuth
for authentication, acknowledge the risk warning, and select **Create as a
plugin**. The only OpusDNS-specific values are that URL and choosing OAuth.
Developer mode is no longer needed, and ChatGPT no longer requires a server to
expose tools named `search` and `fetch`.

<scalar-callout type="warning">
Full MCP support — every tool this server exposes, writes included — is
<a href="https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt">available
only to ChatGPT Business and Enterprise/Edu workspaces on the web</a>. Pro
accounts can connect a custom MCP server with read/fetch permissions only, and
the mobile apps cannot connect one at all. This is an OpenAI product limitation;
nothing on the OpusDNS side can lift it.
</scalar-callout>

In a Business workspace only admins and owners can add the server and publish it
for the workspace. In Enterprise/Edu, admins can also let selected members add
it through role-based access control; publishing stays with admins and owners.
Members see the server once it is published. OpenAI moves these menus often —
the setup used to sit behind a developer mode toggle under Settings, and before
that under Connectors → Advanced — so treat OpenAI's documentation, not any
particular path, as authoritative.

Once a workspace has published the server, ChatGPT works from a snapshot of its
tool list. If a server release changes a tool, calls to it can fail until an
admin refreshes the tool list in the workspace's app settings.

Deep research uses custom MCP servers for reads only, which puts `bulk_submit`
out of reach there.

### OpenAI Responses API

The Responses API cannot connect at the moment. Its `mcp` tool does not run a
sign-in; it takes an access token that you already hold. Getting one yourself
needs a client ID, and OpusDNS does not issue any. For a programmatic agent, call
the [OpusDNS API](/introduction/quickstart) with an API key.

## Any other MCP client

Everything a client needs:

- **URL** — `https://api.opusdns.com/mcp`
- **Transport** — Streamable HTTP. POST JSON-RPC with
  `Accept: application/json, text/event-stream`
- **Authentication** — OAuth 2.1 authorization code with PKCE (`S256`)
- **Client ID** — a Client ID Metadata Document from a [supported
  vendor](/mcp-server/connect/oauth#4-identify-the-client). Dynamic Client
  Registration is closed, and OpusDNS does not issue client IDs
- **Scopes to request** — `openid profile email opusdns:mcp offline_access`
- **Session** — none. The server is stateless
- **CORS** — open, and `WWW-Authenticate` is exposed, so a browser-based client
  can read the challenge

A client without such a document cannot connect at the moment. That includes your
own agent and clients that only speak stdio and need a bridge such as
`mcp-remote`.

Full discovery chain and token requirements: [OAuth
details](/mcp-server/connect/oauth).

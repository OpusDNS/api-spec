# OAuth details

Most clients handle all of this for you — this page is for writing your own
client, or debugging one that will not connect.

The server is an OAuth 2.1 protected resource. It authenticates the caller and
forwards the identity to the OpusDNS API; the API decides what that identity is
allowed to do.

## The discovery chain

### 1. An unauthenticated call is challenged

```bash
curl -i -X POST 'https://api.opusdns.com/mcp' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json, text/event-stream' \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

```http
HTTP/2 401
www-authenticate: Bearer resource_metadata="https://api.opusdns.com/.well-known/oauth-protected-resource"

{"error":"authentication_required"}
```

The `WWW-Authenticate` header is the entry point: it names the metadata document
rather than the authorization server, so the resource can move realms without
clients being reconfigured.

### 2. Fetch the protected-resource metadata

```bash
curl https://api.opusdns.com/.well-known/oauth-protected-resource
```

```json
{
  "resource": "https://api.opusdns.com/mcp",
  "authorization_servers": ["https://auth.opusdns.com/realms/production"],
  "bearer_methods_supported": ["header"],
  "scopes_supported": ["profile", "email", "opusdns:mcp", "offline_access"],
  "resource_documentation": "https://developers.opusdns.com/mcp-server"
}
```

Sandbox differs in two fields: the authorization server is
`https://auth.opusdns.com/realms/sandbox` and the resource is
`https://sandbox.opusdns.com/mcp`.

The document is also served at
`/.well-known/oauth-protected-resource/mcp`, for clients that append the
resource path.

### 3. Fetch the authorization-server metadata

```bash
curl https://auth.opusdns.com/realms/production/.well-known/openid-configuration
```

Supported grants include authorization code with PKCE (`S256`), refresh token,
and device code. The device-code grant is the one to use for an agent with no
browser.

### 4. Identify the client

The identity provider knows a client in one of two ways.

**A Client ID Metadata Document (CIMD).** The `client_id` is an `https` URL, and
the identity provider reads the client's name and redirect URIs from the document
behind it. Nothing has to be registered. OpusDNS accepts these documents from:

| Client | Host of the `client_id` |
| --- | --- |
| Claude Code, Claude desktop and web | `claude.ai` |
| ChatGPT, Codex 0.148.0 or later | `chatgpt.com` |
| VS Code and GitHub Copilot in it | `vscode.dev`, `insiders.vscode.dev` |
| opencode 2.2 or later | `opencode.ai` |
| Zed | `zed.dev` |
| Goose | `goose-docs.ai` |

**A client ID issued by OpusDNS.** Every other client needs one, your own
included. Ask OpusDNS support for it and send the client's name and its redirect
URIs.

<scalar-callout type="warning">
Dynamic Client Registration is closed. The identity provider's metadata still
lists a <code>registration_endpoint</code>, but it answers every request with
<code>403</code>.
</scalar-callout>

### 5. Authorize, exchange, call

Run the authorization-code flow with PKCE, then send the access token on every
call:

```bash
curl -X POST 'https://api.opusdns.com/mcp' \
  --header 'Authorization: Bearer <access_token>' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json, text/event-stream' \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

## Scopes

| Scope | Why |
| --- | --- |
| `openid` | Sent on the authorization request, but deliberately **absent** from `scopes_supported` |
| `profile`, `email` | Identify the signed-in user |
| `opusdns:mcp` | The resource scope for this server |
| `offline_access` | Refresh tokens, so you are not re-prompted every hour |

The two oddities in that table are deliberate, and both change what a client has
to do.

### Why `openid` is not advertised

`openid` is the OpenID Connect authentication marker, not a resource scope, and
the identity provider does not have it as a scope that a client can be granted.

So: keep sending `openid` on the authorization request, where it is handled
specially. Just do not expect to find it in `scopes_supported`.

### Why offline access is advertised

RFC 9728 says a resource server SHOULD NOT advertise the `offline_access` scope.
This one does, on purpose.

Clients commonly take the scopes they ask for from `scopes_supported`. Without
`offline_access` in that list, such a client gets no refresh token, and you would
have to sign in again whenever the access token expires.

<scalar-callout type="info">
If you are writing your own client: treat <code>scopes_supported</code> here as
the set to request, not as an RFC-pure list of resource scopes.
</scalar-callout>

## What the server checks

| Check | Requirement |
| --- | --- |
| Signature | Verified against the realm's published signing keys |
| `iss` | Must match the environment's realm issuer exactly |
| `exp` | Must be present and in the future. A token with no `exp` is rejected |
| `aud` | Must include the audience the deployment requires |

Request the `opusdns:mcp` scope and the resulting token carries the audience the
server requires. A token minted for the sandbox realm will not authenticate
against production, and vice versa.

## Metadata aliases and redirects

Some clients probe for authorization-server metadata at the resource URL rather
than following the protected-resource document. Those probes are redirected to
the realm:

| Path | Behaviour |
| --- | --- |
| `/.well-known/oauth-protected-resource` | The metadata document |
| `/.well-known/oauth-protected-resource/mcp` | The same document |
| `…/.well-known/openid-configuration` | `302` to the realm's discovery document |
| `…/.well-known/oauth-authorization-server` | `302` to the realm's discovery document |

## What is not supported

<scalar-callout type="danger">
The hosted MCP endpoint does not accept API keys. An
<code>X-Api-Key</code> header is ignored, the request counts as anonymous, and
you get <code>401 {"error":"authentication_required"}</code>. Use the OAuth flow.
API keys remain the right credential for direct API calls — see
<a href="/introduction/authentication">Authentication</a>.
</scalar-callout>

## Permissions come from your account, not from scopes

Authentication proves who you are. Authorization is decided by the OpusDNS API
from your organization roles, and it answers `403` when you lack the right.
Holding `opusdns:mcp` does not grant write access to anything.

<scalar-callout type="warning">
An MCP session inherits your own permissions. If your account can delete domains,
so can an agent acting for you — which is what the approval gate is for. See
<a href="/mcp-server/approvals">Approvals and confirmations</a> and
<a href="/account/organizations/roles">Roles &amp; permissions</a>.
</scalar-callout>

# NestJS JSONPlaceholder API

The same public [JSONPlaceholder](https://jsonplaceholder.typicode.com) proxy API as `../express-jsonplaceholder`, implemented with the **NestJS** framework, TypeScript decorators, modules, controllers, and an injectable service.

## Requirements

- Node.js >= 20 (uses the built-in `fetch` API)

## Environment Variables

Copy the committed `.env.example` file to `.env` to configure the server locally:

```bash
cp .env.example .env
# PowerShell: Copy-Item .env.example .env
```

`.env` is listed in `.gitignore` and is never committed; only `.env.example` is tracked.

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | Port the NestJS server listens on |
| `JSONPLACEHOLDER_BASE_URL` | `https://jsonplaceholder.typicode.com` | Upstream JSONPlaceholder host (can point to a local mock) |

Values are loaded automatically via `dotenv/config` in `src/main.ts`.

## Getting Started

```bash
npm install
cp .env.example .env
npm run build
npm start
```

Or for development with automatic reload:

```bash
npm run dev
```

The server listens on `http://localhost:3000` by default.

## Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | API index with endpoint directory and upstream URL |
| `GET` | `/users` | All public users |
| `GET` | `/posts` | All public posts |
| `GET` | `/comments` | All public comments |
| `GET` | `/todos` | All public todos |
| `GET` | `/healthz` | Health check with uptime and timestamp |

Each resource also supports `/:id` (for example `/posts/1`) and allowlisted query parameters such as `?userId=1&_limit=5`. Responses use the same shape as the Express version: `{ resource, count, data }` or `{ resource, id, data }`.

## Examples

```bash
curl http://localhost:3000/
curl http://localhost:3000/users?_limit=3
curl http://localhost:3000/posts/1
curl http://localhost:3000/comments?postId=1
curl http://localhost:3000/todos?completed=true
curl http://localhost:3000/healthz
```

## Project Structure

```text
src/
  main.ts                                  # NestFactory bootstrap
  config.ts                                # Port, upstream URL, allowlists
  app.module.ts                            # Root Nest module
  app.controller.ts                        # / and /healthz
  jsonplaceholder/
    jsonplaceholder.service.ts             # Injectable upstream fetch service
    jsonplaceholder.controller.ts          # Resource routes
```

For the plain Express version of this API, see `../express-jsonplaceholder`.

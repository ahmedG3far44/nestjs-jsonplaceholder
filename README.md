# NestJS JSONPlaceholder API

The same public [JSONPlaceholder](https://jsonplaceholder.typicode.com) proxy API as `../express-jsonplaceholder`, implemented with the **NestJS** framework, TypeScript decorators, modules, controllers, and an injectable service.

## Requirements

- Node.js >= 20 (uses the built-in `fetch` API)

## Getting Started

```bash
npm install
npm run build
npm start
```

Or for development with automatic reload:

```bash
npm run dev
```

The server listens on `http://localhost:3000` by default. Copy `.env.example` to `.env` to customize `PORT` or the upstream URL.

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

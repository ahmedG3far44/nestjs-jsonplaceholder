export const PORT = Number(process.env.PORT) || 3000;

export const UPSTREAM_BASE_URL = (
  process.env.JSONPLACEHOLDER_BASE_URL || 'https://jsonplaceholder.typicode.com'
).replace(/\/+$/, '');

export const RESOURCES = ['users', 'posts', 'comments', 'todos'] as const;

export const ALLOWED_QUERY_KEYS = new Set([
  'id',
  'userId',
  'postId',
  'todoId',
  'completed',
  'q',
  '_limit',
  '_start',
  '_sort',
  '_order',
]);

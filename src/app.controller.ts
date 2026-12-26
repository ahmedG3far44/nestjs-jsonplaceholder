import { Controller, Get } from '@nestjs/common';
import { UPSTREAM_BASE_URL } from './config';

const startedAt = Date.now();

const endpoints = [
  { method: 'GET', path: '/users', description: 'Public users from JSONPlaceholder' },
  { method: 'GET', path: '/posts', description: 'Public posts from JSONPlaceholder' },
  { method: 'GET', path: '/comments', description: 'Public comments from JSONPlaceholder' },
  { method: 'GET', path: '/todos', description: 'Public todos from JSONPlaceholder' },
  { method: 'GET', path: '/healthz', description: 'Service health check' },
];

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      name: 'nestjs-jsonplaceholder',
      version: '1.0.0',
      description: 'A public read-only API proxy for JSONPlaceholder data',
      upstream: UPSTREAM_BASE_URL,
      endpoints,
      notes: 'Each resource supports optional query filters (e.g. ?_limit=5, ?userId=1) and /:id lookups.',
      health:"app is running correct"
    };
  }

  @Get('healthz')
  getHealth() {
    return {
      status: 'ok',
      uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
      timestamp: new Date().toISOString(),
      upstream: UPSTREAM_BASE_URL,
    };
  }
}

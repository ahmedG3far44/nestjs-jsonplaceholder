import { Controller, Get, Param, Query } from '@nestjs/common';
import { JsonPlaceholderService, type Resource } from './jsonplaceholder.service';

@Controller()
export class JsonPlaceholderController {
  constructor(private readonly service: JsonPlaceholderService) {}

  private async collection(resource: Resource, query: Record<string, unknown>) {
    const data = await this.service.fetchResource(resource, { query });
    return { resource, count: Array.isArray(data) ? data.length : 1, data };
  }

  private async item(resource: Resource, id: string) {
    const data = await this.service.fetchResource(resource, { id });
    return { resource, id, data };
  }

  @Get('users')
  getUsers(@Query() query: Record<string, unknown>) {
    return this.collection('users', query);
  }

  @Get('users/:id')
  getUser(@Param('id') id: string) {
    return this.item('users', id);
  }

  @Get('posts')
  getPosts(@Query() query: Record<string, unknown>) {
    return this.collection('posts', query);
  }

  @Get('posts/:id')
  getPost(@Param('id') id: string) {
    return this.item('posts', id);
  }

  @Get('comments')
  getComments(@Query() query: Record<string, unknown>) {
    return this.collection('comments', query);
  }

  @Get('comments/:id')
  getComment(@Param('id') id: string) {
    return this.item('comments', id);
  }

  @Get('todos')
  getTodos(@Query() query: Record<string, unknown>) {
    return this.collection('todos', query);
  }

  @Get('todos/:id')
  getTodo(@Param('id') id: string) {
    return this.item('todos', id);
  }
}

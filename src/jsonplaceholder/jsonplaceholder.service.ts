import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ALLOWED_QUERY_KEYS, RESOURCES, UPSTREAM_BASE_URL } from '../config';

export type Resource = (typeof RESOURCES)[number];

@Injectable()
export class JsonPlaceholderService {
  async fetchResource(
    resource: string,
    options: { id?: string; query?: Record<string, unknown> } = {},
  ): Promise<unknown> {
    if (!RESOURCES.includes(resource as Resource)) {
      throw new HttpException(`Unknown resource: ${resource}`, HttpStatus.BAD_REQUEST);
    }

    const { id, query = {} } = options;
    if (id !== undefined && !/^\d+$/.test(id)) {
      throw new HttpException('Resource id must be a positive integer', HttpStatus.BAD_REQUEST);
    }

    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      if (ALLOWED_QUERY_KEYS.has(key) && typeof value === 'string') {
        params.set(key, value);
      }
    }

    const path = id === undefined ? resource : `${resource}/${id}`;
    const search = params.toString();
    const url = `${UPSTREAM_BASE_URL}/${path}${search ? `?${search}` : ''}`;

    let response: Response;
    try {
      response = await fetch(url, { headers: { Accept: 'application/json' } });
    } catch (error) {
      throw new HttpException(
        `Could not reach JSONPlaceholder upstream: ${(error as Error).message}`,
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    if (!response.ok) {
      throw new HttpException(
        `JSONPlaceholder returned ${response.status}`,
        response.status === 404 ? HttpStatus.NOT_FOUND : HttpStatus.BAD_GATEWAY,
      );
    }

    return response.json();
  }
}

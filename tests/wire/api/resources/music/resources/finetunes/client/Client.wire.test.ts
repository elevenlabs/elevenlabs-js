import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { FinetunesClient } from '../../../../../../../../src/api/resources/music/resources/finetunes/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('FinetunesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            finetunes: [
              {
                id: 'test-value',
                name: 'test-value',
                tags: ['test-value'],
                primary_genre: 'test-value',
                model_id: 'test-value',
                created_at: '2024-01-01T00:00:00.000Z',
                visibility: 'private',
                created_by: 'self',
                status: 'pending',
                training_progress: 1,
                failure_reason: 'audio_processing_failed',
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      visibility: 'private',
      createdBy: 'self',
      sort: 'created_at',
      sortDirection: 'asc',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('visibility')).toBe('private');
    expect(parsedUrl.searchParams.get('created_by')).toBe('self');
    expect(parsedUrl.searchParams.get('sort')).toBe('created_at');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(result).toEqual({
      finetunes: [
        {
          id: 'test-value',
          name: 'test-value',
          tags: ['test-value'],
          primaryGenre: 'test-value',
          modelId: 'test-value',
          createdAt: new Date('2024-01-01T00:00:00.000Z'),
          visibility: 'private',
          createdBy: 'self',
          status: 'pending',
          trainingProgress: 1,
          failureReason: 'audio_processing_failed',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        visibility: 'private',
        createdBy: 'self',
        sort: 'created_at',
        sortDirection: 'asc',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        visibility: 'private',
        createdBy: 'self',
        sort: 'created_at',
        sortDirection: 'asc',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            tags: ['test-value'],
            primary_genre: 'test-value',
            model_id: 'test-value',
            created_at: '2024-01-01T00:00:00.000Z',
            visibility: 'private',
            created_by: 'self',
            status: 'pending',
            training_progress: 1,
            failure_reason: 'audio_processing_failed',
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      primaryGenre: 'test-value',
      files: [new ArrayBuffer(0)],
      tags: ['test-value'],
      visibility: 'private',
      modelId: 'music_v1',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.get('primary_genre')).toBe(String('test-value'));
    expect(formData.getAll('files')).toHaveLength(1);
    expect(formData.getAll('files')[0]).toBeInstanceOf(Blob);
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        primaryGenre: 'test-value',
        files: [new ArrayBuffer(0)],
        tags: ['test-value'],
        visibility: 'private',
        modelId: 'music_v1',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        primaryGenre: 'test-value',
        files: [new ArrayBuffer(0)],
        tags: ['test-value'],
        visibility: 'private',
        modelId: 'music_v1',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            tags: ['test-value'],
            primary_genre: 'test-value',
            model_id: 'test-value',
            created_at: '2024-01-01T00:00:00.000Z',
            visibility: 'private',
            created_by: 'self',
            status: 'pending',
            training_progress: 1,
            failure_reason: 'audio_processing_failed',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            tags: ['test-value'],
            primary_genre: 'test-value',
            model_id: 'test-value',
            created_at: '2024-01-01T00:00:00.000Z',
            visibility: 'private',
            created_by: 'self',
            status: 'pending',
            training_progress: 1,
            failure_reason: 'audio_processing_failed',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      visibility: 'private',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      tags: ['test-value'],
      primary_genre: 'test-value',
      visibility: 'private',
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        tags: ['test-value'],
        primaryGenre: 'test-value',
        visibility: 'private',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        tags: ['test-value'],
        primaryGenre: 'test-value',
        visibility: 'private',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            tags: ['test-value'],
            primary_genre: 'test-value',
            model_id: 'test-value',
            created_at: '2024-01-01T00:00:00.000Z',
            visibility: 'private',
            created_by: 'self',
            status: 'pending',
            training_progress: 1,
            failure_reason: 'audio_processing_failed',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    });
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new FinetunesClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

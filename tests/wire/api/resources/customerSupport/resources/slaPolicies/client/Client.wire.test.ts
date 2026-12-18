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
import { SlaPoliciesClient } from '../../../../../../../../src/api/resources/customerSupport/resources/slaPolicies/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SlaPoliciesClient (wire)', () => {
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
            results: [
              {
                id: 'test-value',
                name: 'test-value',
                description: 'test-value',
                targets: [{ metric: 'first_response', priority: 'low', duration_secs: 1 }],
                archived: true,
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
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

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ includeArchived: true, pageSize: 1, cursor: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('include_archived')).toBe('true');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
          archived: true,
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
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

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ includeArchived: true, pageSize: 1, cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ includeArchived: true, pageSize: 1, cursor: 'test-value' }),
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
            description: 'test-value',
            targets: [{ metric: 'first_response', priority: 'low', duration_secs: 1 }],
            archived: true,
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', duration_secs: 1 }],
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      archived: true,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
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

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        description: 'test-value',
        targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        description: 'test-value',
        targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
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
            description: 'test-value',
            targets: [{ metric: 'first_response', priority: 'low', duration_secs: 1 }],
            archived: true,
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      archived: true,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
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

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);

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
            description: 'test-value',
            targets: [{ metric: 'first_response', priority: 'low', duration_secs: 1 }],
            archived: true,
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      archived: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', duration_secs: 1 }],
      archived: true,
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      archived: true,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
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

    const service = new SlaPoliciesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        description: 'test-value',
        targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
        archived: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        description: 'test-value',
        targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
        archived: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

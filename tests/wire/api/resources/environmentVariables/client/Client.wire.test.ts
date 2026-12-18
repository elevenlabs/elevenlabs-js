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
import { EnvironmentVariablesClient } from '../../../../../../src/api/resources/environmentVariables/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('EnvironmentVariablesClient (wire)', () => {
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
            environment_variables: [
              {
                label: 'test-value',
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                created_by_user_id: 'test-value',
                type: 'string',
                id: 'test-value',
                workspace_id: 'test-value',
                values: { key: 'test-value' },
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

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      label: 'test-value',
      environment: 'test-value',
      type: 'string',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('label')).toBe('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(parsedUrl.searchParams.get('type')).toBe('string');
    expect(result).toEqual({
      environmentVariables: [
        {
          label: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          createdByUserId: 'test-value',
          type: 'string',
          id: 'test-value',
          workspaceId: 'test-value',
          values: { key: 'test-value' },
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

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        label: 'test-value',
        environment: 'test-value',
        type: 'string',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        label: 'test-value',
        environment: 'test-value',
        type: 'string',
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
            label: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            created_by_user_id: 'test-value',
            type: 'string',
            id: 'test-value',
            workspace_id: 'test-value',
            values: { key: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      type: 'string',
      label: 'test-value',
      values: { key: 'test-value' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      type: 'string',
      label: 'test-value',
      values: { key: 'test-value' },
    });
    expect(result).toEqual({
      label: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      createdByUserId: 'test-value',
      type: 'string',
      id: 'test-value',
      workspaceId: 'test-value',
      values: { key: 'test-value' },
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

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({ type: 'string', label: 'test-value', values: { key: 'test-value' } }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({ type: 'string', label: 'test-value', values: { key: 'test-value' } }),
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
            label: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            created_by_user_id: 'test-value',
            type: 'string',
            id: 'test-value',
            workspace_id: 'test-value',
            values: { key: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      label: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      createdByUserId: 'test-value',
      type: 'string',
      id: 'test-value',
      workspaceId: 'test-value',
      values: { key: 'test-value' },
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

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);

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
            label: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            created_by_user_id: 'test-value',
            type: 'string',
            id: 'test-value',
            workspace_id: 'test-value',
            values: { key: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', { values: { key: 'test-value' } });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ values: { key: 'test-value' } });
    expect(result).toEqual({
      label: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      createdByUserId: 'test-value',
      type: 'string',
      id: 'test-value',
      workspaceId: 'test-value',
      values: { key: 'test-value' },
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

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', { values: { key: 'test-value' } }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', { values: { key: 'test-value' } }),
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
        return new Response(null, { status: 204 });
      }),
    );

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new EnvironmentVariablesClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

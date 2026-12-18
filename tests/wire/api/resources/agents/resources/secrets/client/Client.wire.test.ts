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
import { SecretsClient } from '../../../../../../../../src/api/resources/agents/resources/secrets/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SecretsClient (wire)', () => {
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
            secrets: [
              {
                type: 'stored',
                secret_id: 'test-value',
                name: 'test-value',
                used_by: {
                  tools: [
                    {
                      id: 'test-value',
                      name: 'test-value',
                      created_at_unix_secs: 1,
                      access_level: 'admin',
                      type: 'available',
                    },
                  ],
                  tools_has_more: true,
                  agents: [
                    {
                      referenced_resource_ids: ['test-value'],
                      id: 'test-value',
                      name: 'test-value',
                      created_at_unix_secs: 1,
                      access_level: 'admin',
                      type: 'available',
                    },
                  ],
                  agents_has_more: true,
                  phone_numbers_has_more: true,
                  others: ['conversation_initiation_webhook'],
                },
              },
            ],
            next_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 1,
      dependencyLimit: 1,
      search: 'test-value',
      includeDependencies: true,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('dependency_limit')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('include_dependencies')).toBe('true');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      secrets: [
        {
          type: 'stored',
          secretId: 'test-value',
          name: 'test-value',
          usedBy: {
            tools: [
              {
                id: 'test-value',
                name: 'test-value',
                createdAtUnixSecs: 1,
                accessLevel: 'admin',
                type: 'available',
              },
            ],
            toolsHasMore: true,
            agents: [
              {
                referencedResourceIds: ['test-value'],
                id: 'test-value',
                name: 'test-value',
                createdAtUnixSecs: 1,
                accessLevel: 'admin',
                type: 'available',
              },
            ],
            agentsHasMore: true,
            phoneNumbersHasMore: true,
            others: ['conversation_initiation_webhook'],
          },
        },
      ],
      nextCursor: 'test-value',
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 1,
        dependencyLimit: 1,
        search: 'test-value',
        includeDependencies: true,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 1,
        dependencyLimit: 1,
        search: 'test-value',
        includeDependencies: true,
        cursor: 'test-value',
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
          JSON.stringify({ type: 'stored', secret_id: 'test-value', name: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({ type: 'new', name: 'test-value', value: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      type: 'new',
      name: 'test-value',
      value: 'test-value',
    });
    expect(result).toEqual({ type: 'stored', secretId: 'test-value', name: 'test-value' });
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({ type: 'new', name: 'test-value', value: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({ type: 'new', name: 'test-value', value: 'test-value' }),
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
            type: 'stored',
            secret_id: 'test-value',
            name: 'test-value',
            used_by: {
              tools: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  created_at_unix_secs: 1,
                  access_level: 'admin',
                  type: 'available',
                },
              ],
              tools_has_more: true,
              agents: [
                {
                  referenced_resource_ids: ['test-value'],
                  id: 'test-value',
                  name: 'test-value',
                  created_at_unix_secs: 1,
                  access_level: 'admin',
                  type: 'available',
                },
              ],
              agents_has_more: true,
              phone_numbers: [
                {
                  phone_number_id: 'test-value',
                  phone_number: 'test-value',
                  label: 'test-value',
                  provider: 'twilio',
                },
              ],
              phone_numbers_has_more: true,
              mcp_servers: [
                {
                  id: 'test-value',
                  name: 'test-value',
                  created_at_unix_secs: 1,
                  access_level: 'admin',
                  type: 'available',
                },
              ],
              others: ['conversation_initiation_webhook'],
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      type: 'stored',
      secretId: 'test-value',
      name: 'test-value',
      usedBy: {
        tools: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        toolsHasMore: true,
        agents: [
          {
            referencedResourceIds: ['test-value'],
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        agentsHasMore: true,
        phoneNumbers: [
          {
            phoneNumberId: 'test-value',
            phoneNumber: 'test-value',
            label: 'test-value',
            provider: 'twilio',
          },
        ],
        phoneNumbersHasMore: true,
        mcpServers: [
          {
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        others: ['conversation_initiation_webhook'],
      },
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);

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
          JSON.stringify({ type: 'stored', secret_id: 'test-value', name: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      type: 'update',
      name: 'test-value',
      value: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      type: 'update',
      name: 'test-value',
      value: 'test-value',
    });
    expect(result).toEqual({ type: 'stored', secretId: 'test-value', name: 'test-value' });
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', { type: 'update', name: 'test-value', value: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', { type: 'update', name: 'test-value', value: 'test-value' }),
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getDependencies sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            dependencies: [
              {
                id: 'test-value',
                name: 'test-value',
                created_at_unix_secs: 1,
                access_level: 'admin',
                type: 'available',
              },
            ],
            next_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getDependencies('test-value', 'tools', {
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('tools');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      dependencies: [
        {
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      nextCursor: 'test-value',
    });
  });

  it('getDependencies decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new SecretsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getDependencies('test-value', 'tools', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getDependencies('test-value', 'tools', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

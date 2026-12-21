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
import { AuthConnectionsClient } from '../../../../../../../../src/api/resources/workspace/resources/authConnections/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AuthConnectionsClient (wire)', () => {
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
            auth_connections: [
              {
                name: 'test-value',
                provider: 'test-value',
                client_id: 'test-value',
                token_url: 'test-value',
                scopes: ['test-value'],
                extra_params: { key: 'test-value' },
                basic_auth_in_header: true,
                id: 'test-value',
                status_detail: 'test-value',
                status_updated_at: 'test-value',
                custom_headers: { key: 'test-value' },
                auth_type: 'oauth2_client_credentials',
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      authConnections: [
        {
          name: 'test-value',
          provider: 'test-value',
          clientId: 'test-value',
          tokenUrl: 'test-value',
          scopes: ['test-value'],
          extraParams: { key: 'test-value' },
          basicAuthInHeader: true,
          id: 'test-value',
          statusDetail: 'test-value',
          statusUpdatedAt: 'test-value',
          customHeaders: { key: 'test-value' },
          authType: 'oauth2_client_credentials',
        },
      ],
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

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list()).rejects.toMatchObject({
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
            name: 'test-value',
            provider: 'test-value',
            client_id: 'test-value',
            token_url: 'test-value',
            scopes: ['test-value'],
            extra_params: { key: 'test-value' },
            basic_auth_in_header: true,
            id: 'test-value',
            used_by: {},
            status: 'active',
            status_detail: 'test-value',
            status_updated_at: 'test-value',
            custom_headers: { key: 'test-value' },
            auth_type: 'oauth2_client_credentials',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
      authType: 'oauth2_client_credentials',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      provider: 'test-value',
      client_id: 'test-value',
      token_url: 'test-value',
      scopes: ['test-value'],
      extra_params: { key: 'test-value' },
      basic_auth_in_header: true,
      client_secret: 'test-value',
      custom_headers: { key: 'test-value' },
      auth_type: 'oauth2_client_credentials',
    });
    expect(result).toEqual({
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      customHeaders: { key: 'test-value' },
      authType: 'oauth2_client_credentials',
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

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        provider: 'test-value',
        clientId: 'test-value',
        tokenUrl: 'test-value',
        scopes: ['test-value'],
        extraParams: { key: 'test-value' },
        basicAuthInHeader: true,
        clientSecret: 'test-value',
        customHeaders: { key: 'test-value' },
        authType: 'oauth2_client_credentials',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        provider: 'test-value',
        clientId: 'test-value',
        tokenUrl: 'test-value',
        scopes: ['test-value'],
        extraParams: { key: 'test-value' },
        basicAuthInHeader: true,
        clientSecret: 'test-value',
        customHeaders: { key: 'test-value' },
        authType: 'oauth2_client_credentials',
      }),
    ).rejects.toMatchObject({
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
            name: 'test-value',
            provider: 'test-value',
            client_id: 'test-value',
            token_url: 'test-value',
            scopes: ['test-value'],
            extra_params: { key: 'test-value' },
            basic_auth_in_header: true,
            id: 'test-value',
            used_by: {},
            status: 'active',
            status_detail: 'test-value',
            status_updated_at: 'test-value',
            custom_headers: { key: 'test-value' },
            auth_type: 'oauth2_client_credentials',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      provider: 'test-value',
      clientId: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      clientSecret: 'test-value',
      customHeaders: { key: 'test-value' },
      authType: 'oauth2_client_credentials',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      provider: 'test-value',
      client_id: 'test-value',
      scopes: ['test-value'],
      extra_params: { key: 'test-value' },
      basic_auth_in_header: true,
      client_secret: 'test-value',
      custom_headers: { key: 'test-value' },
      auth_type: 'oauth2_client_credentials',
    });
    expect(result).toEqual({
      name: 'test-value',
      provider: 'test-value',
      clientId: 'test-value',
      tokenUrl: 'test-value',
      scopes: ['test-value'],
      extraParams: { key: 'test-value' },
      basicAuthInHeader: true,
      id: 'test-value',
      usedBy: {},
      status: 'active',
      statusDetail: 'test-value',
      statusUpdatedAt: 'test-value',
      customHeaders: { key: 'test-value' },
      authType: 'oauth2_client_credentials',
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

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        provider: 'test-value',
        clientId: 'test-value',
        scopes: ['test-value'],
        extraParams: { key: 'test-value' },
        basicAuthInHeader: true,
        clientSecret: 'test-value',
        customHeaders: { key: 'test-value' },
        authType: 'oauth2_client_credentials',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        provider: 'test-value',
        clientId: 'test-value',
        scopes: ['test-value'],
        extraParams: { key: 'test-value' },
        basicAuthInHeader: true,
        clientSecret: 'test-value',
        customHeaders: { key: 'test-value' },
        authType: 'oauth2_client_credentials',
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
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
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

    const service = new AuthConnectionsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

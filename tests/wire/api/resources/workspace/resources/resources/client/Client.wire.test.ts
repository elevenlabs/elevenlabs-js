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
import { ResourcesClient } from '../../../../../../../../src/api/resources/workspace/resources/resources/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ResourcesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            resource_id: 'test-value',
            resource_name: 'test-value',
            resource_type: 'voice',
            creator_user_id: 'test-value',
            anonymous_access_level_override: 'admin',
            role_to_group_ids: { key: ['test-value'] },
            share_options: [{ name: 'test-value', id: 'test-value', type: 'user' }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ResourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { resourceType: 'voice' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('resource_type')).toBe('voice');
    expect(result).toEqual({
      resourceId: 'test-value',
      resourceName: 'test-value',
      resourceType: 'voice',
      creatorUserId: 'test-value',
      anonymousAccessLevelOverride: 'admin',
      roleToGroupIds: { key: ['test-value'] },
      shareOptions: [{ name: 'test-value', id: 'test-value', type: 'user' }],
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

    const service = new ResourcesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { resourceType: 'voice' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { resourceType: 'voice' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('share sends the real wire request and decodes the response', async () => {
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

    const service = new ResourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.share('test-value', {
      role: 'admin',
      resourceType: 'voice',
      userEmail: 'test-value',
      groupId: 'test-value',
      workspaceApiKeyId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      role: 'admin',
      resource_type: 'voice',
      user_email: 'test-value',
      group_id: 'test-value',
      workspace_api_key_id: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('share decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ResourcesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.share('test-value', {
        role: 'admin',
        resourceType: 'voice',
        userEmail: 'test-value',
        groupId: 'test-value',
        workspaceApiKeyId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.share('test-value', {
        role: 'admin',
        resourceType: 'voice',
        userEmail: 'test-value',
        groupId: 'test-value',
        workspaceApiKeyId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('unshare sends the real wire request and decodes the response', async () => {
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

    const service = new ResourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.unshare('test-value', {
      resourceType: 'voice',
      userEmail: 'test-value',
      groupId: 'test-value',
      workspaceApiKeyId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      resource_type: 'voice',
      user_email: 'test-value',
      group_id: 'test-value',
      workspace_api_key_id: 'test-value',
    });
    expect(result).toEqual({});
  });

  it('unshare decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ResourcesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.unshare('test-value', {
        resourceType: 'voice',
        userEmail: 'test-value',
        groupId: 'test-value',
        workspaceApiKeyId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.unshare('test-value', {
        resourceType: 'voice',
        userEmail: 'test-value',
        groupId: 'test-value',
        workspaceApiKeyId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

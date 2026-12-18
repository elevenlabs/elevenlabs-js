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
import { GroupsClient } from '../../../../../../../../src/api/resources/workspace/resources/groups/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('GroupsClient (wire)', () => {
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
            key: {
              name: 'test-value',
              id: 'test-value',
              members: ['test-value'],
              permissions: ['text_to_speech'],
              group_usage_limit: 1,
              group_pvc_limit: 1,
              group_concurrency_limit: 1,
              group_dubbing_concurrency_limit: 1,
              group_music_concurrency_limit: 1,
              character_count: 1,
              is_scim_synced: true,
              scim_group: {
                scim_external_id: 'test-value',
                display_name: 'test-value',
                created_at_unix: 1,
                updated_at_unix: 1,
                seat_type: 'workspace_admin',
              },
              scim_frozen: true,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new GroupsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      key: {
        name: 'test-value',
        id: 'test-value',
        members: ['test-value'],
        permissions: ['text_to_speech'],
        groupUsageLimit: 1,
        groupPvcLimit: 1,
        groupConcurrencyLimit: 1,
        groupDubbingConcurrencyLimit: 1,
        groupMusicConcurrencyLimit: 1,
        characterCount: 1,
        isScimSynced: true,
        scimGroup: {
          scimExternalId: 'test-value',
          displayName: 'test-value',
          createdAtUnix: 1,
          updatedAtUnix: 1,
          seatType: 'workspace_admin',
        },
        scimFrozen: true,
      },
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

    const service = new GroupsClient({ baseUrl } as BaseClientOptions);

    await expect(service.list()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('search sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify([
            { name: 'test-value', id: 'test-value', members_emails: ['test-value'] },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new GroupsClient({ baseUrl } as BaseClientOptions);
    const result = await service.search({ name: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('name')).toBe('test-value');
    expect(result).toEqual([
      { name: 'test-value', id: 'test-value', membersEmails: ['test-value'] },
    ]);
  });

  it('search decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new GroupsClient({ baseUrl } as BaseClientOptions);

    await expect(service.search({ name: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.search({ name: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateUsageLimit sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new GroupsClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateUsageLimit('test-value', { usageLimit: 0 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ usage_limit: 0 });
    expect(result).toEqual({ status: 'test-value' });
  });

  it('updateUsageLimit decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new GroupsClient({ baseUrl } as BaseClientOptions);

    await expect(service.updateUsageLimit('test-value', { usageLimit: 0 })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.updateUsageLimit('test-value', { usageLimit: 0 })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

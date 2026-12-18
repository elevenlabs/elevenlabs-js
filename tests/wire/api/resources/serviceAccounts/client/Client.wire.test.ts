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
import { ServiceAccountsClient } from '../../../../../../src/api/resources/serviceAccounts/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ServiceAccountsClient (wire)', () => {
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
            'service-accounts': [
              {
                service_account_user_id: 'test-value',
                name: 'test-value',
                created_at_unix: 1,
                'api-keys': [
                  {
                    name: 'test-value',
                    hint: 'test-value',
                    key_id: 'test-value',
                    service_account_user_id: 'test-value',
                    created_at_unix: 1,
                    is_disabled: true,
                    character_limit: 1,
                    character_count: 1,
                    hashed_xi_api_key: 'test-value',
                    allowed_ips: ['test-value'],
                    third_party_disable_allowed: true,
                    expires_at_unix: 1,
                  },
                ],
                default_sharing_groups: [
                  {
                    group: {
                      name: 'test-value',
                      id: 'test-value',
                      members: ['test-value'],
                      permissions: ['text_to_speech'],
                      character_count: 1,
                      is_scim_synced: true,
                      scim_frozen: true,
                    },
                    permission_level: 'admin',
                  },
                ],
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

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      serviceAccounts: [
        {
          serviceAccountUserId: 'test-value',
          name: 'test-value',
          createdAtUnix: 1,
          apiKeys: [
            {
              name: 'test-value',
              hint: 'test-value',
              keyId: 'test-value',
              serviceAccountUserId: 'test-value',
              createdAtUnix: 1,
              isDisabled: true,
              characterLimit: 1,
              characterCount: 1,
              hashedXiApiKey: 'test-value',
              allowedIps: ['test-value'],
              thirdPartyDisableAllowed: true,
              expiresAtUnix: 1,
            },
          ],
          defaultSharingGroups: [
            {
              group: {
                name: 'test-value',
                id: 'test-value',
                members: ['test-value'],
                permissions: ['text_to_speech'],
                characterCount: 1,
                isScimSynced: true,
                scimFrozen: true,
              },
              permissionLevel: 'admin',
            },
          ],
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

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);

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
        return new Response(JSON.stringify({ 'service-account-user-id': 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      default_sharing_groups: [{ group_id: 'test-value', permission_level: 'admin' }],
    });
    expect(result).toEqual({ serviceAccountUserId: 'test-value' });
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

    const service = new ServiceAccountsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        defaultSharingGroups: [{ groupId: 'test-value', permissionLevel: 'admin' }],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

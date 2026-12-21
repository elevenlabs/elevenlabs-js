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
import { PronunciationDictionariesClient } from '../../../../../../src/api/resources/pronunciationDictionaries/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('PronunciationDictionariesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('createFromFile sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            created_by: 'test-value',
            creation_time_unix: 1,
            version_id: 'test-value',
            version_rules_num: 1,
            description: 'test-value',
            permission_on_resource: 'admin',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.createFromFile({
      name: 'test-value',
      file: new ArrayBuffer(0),
      description: 'test-value',
      workspaceAccess: 'admin',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('description')).toBe(String('test-value'));
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      versionId: 'test-value',
      versionRulesNum: 1,
      description: 'test-value',
      permissionOnResource: 'admin',
    });
  });

  it('createFromFile decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createFromFile({
        name: 'test-value',
        file: new ArrayBuffer(0),
        description: 'test-value',
        workspaceAccess: 'admin',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createFromFile({
        name: 'test-value',
        file: new ArrayBuffer(0),
        description: 'test-value',
        workspaceAccess: 'admin',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createFromRules sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            created_by: 'test-value',
            creation_time_unix: 1,
            version_id: 'test-value',
            version_rules_num: 1,
            description: 'test-value',
            permission_on_resource: 'admin',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.createFromRules({
      rules: [
        {
          stringToReplace: 'test-value',
          caseSensitive: true,
          wordBoundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
      name: 'test-value',
      description: 'test-value',
      workspaceAccess: 'admin',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      rules: [
        {
          string_to_replace: 'test-value',
          case_sensitive: true,
          word_boundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
      name: 'test-value',
      description: 'test-value',
      workspace_access: 'admin',
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      versionId: 'test-value',
      versionRulesNum: 1,
      description: 'test-value',
      permissionOnResource: 'admin',
    });
  });

  it('createFromRules decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createFromRules({
        rules: [
          {
            stringToReplace: 'test-value',
            caseSensitive: true,
            wordBoundaries: true,
            alias: 'test-value',
            type: 'alias',
          },
        ],
        name: 'test-value',
        description: 'test-value',
        workspaceAccess: 'admin',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createFromRules({
        rules: [
          {
            stringToReplace: 'test-value',
            caseSensitive: true,
            wordBoundaries: true,
            alias: 'test-value',
            type: 'alias',
          },
        ],
        name: 'test-value',
        description: 'test-value',
        workspaceAccess: 'admin',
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
            latest_version_id: 'test-value',
            latest_version_rules_num: 1,
            name: 'test-value',
            permission_on_resource: 'admin',
            created_by: 'test-value',
            creation_time_unix: 1,
            archived_time_unix: 1,
            description: 'test-value',
            rules: [
              {
                string_to_replace: 'test-value',
                case_sensitive: true,
                word_boundaries: true,
                alias: 'test-value',
                type: 'alias',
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      latestVersionId: 'test-value',
      latestVersionRulesNum: 1,
      name: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
      description: 'test-value',
      rules: [
        {
          stringToReplace: 'test-value',
          caseSensitive: true,
          wordBoundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);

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
            latest_version_id: 'test-value',
            latest_version_rules_num: 1,
            name: 'test-value',
            permission_on_resource: 'admin',
            created_by: 'test-value',
            creation_time_unix: 1,
            archived_time_unix: 1,
            description: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', { archived: true, name: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ archived: true, name: 'test-value' });
    expect(result).toEqual({
      id: 'test-value',
      latestVersionId: 'test-value',
      latestVersionRulesNum: 1,
      name: 'test-value',
      permissionOnResource: 'admin',
      createdBy: 'test-value',
      creationTimeUnix: 1,
      archivedTimeUnix: 1,
      description: 'test-value',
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', { archived: true, name: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', { archived: true, name: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            pronunciation_dictionaries: [
              {
                id: 'test-value',
                latest_version_id: 'test-value',
                latest_version_rules_num: 1,
                name: 'test-value',
                permission_on_resource: 'admin',
                created_by: 'test-value',
                creation_time_unix: 1,
                archived_time_unix: 1,
                description: 'test-value',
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      sort: 'creation_time_unix',
      sortDirection: 'test-value',
      includeArchived: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('sort')).toBe('creation_time_unix');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('test-value');
    expect(parsedUrl.searchParams.get('include_archived')).toBe('true');
    expect(result).toEqual({
      pronunciationDictionaries: [
        {
          id: 'test-value',
          latestVersionId: 'test-value',
          latestVersionRulesNum: 1,
          name: 'test-value',
          permissionOnResource: 'admin',
          createdBy: 'test-value',
          creationTimeUnix: 1,
          archivedTimeUnix: 1,
          description: 'test-value',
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

    const service = new PronunciationDictionariesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        sort: 'creation_time_unix',
        sortDirection: 'test-value',
        includeArchived: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        sort: 'creation_time_unix',
        sortDirection: 'test-value',
        includeArchived: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

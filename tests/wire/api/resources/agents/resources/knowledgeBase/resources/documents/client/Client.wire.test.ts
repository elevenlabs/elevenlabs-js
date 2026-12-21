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
import { DocumentsClient } from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('DocumentsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('createFromUrl sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            folder_path: [{ id: 'test-value' }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.createFromUrl({
      url: 'test-value',
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      url: 'test-value',
      name: 'test-value',
      parent_folder_id: 'test-value',
      enable_auto_sync: true,
      auto_remove: true,
      minimum_frequency_days: 1,
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      folderPath: [{ id: 'test-value' }],
    });
  });

  it('createFromUrl decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createFromUrl({
        url: 'test-value',
        name: 'test-value',
        parentFolderId: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        minimumFrequencyDays: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createFromUrl({
        url: 'test-value',
        name: 'test-value',
        parentFolderId: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        minimumFrequencyDays: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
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
            folder_path: [{ id: 'test-value' }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.createFromFile({
      file: new ArrayBuffer(0),
      name: 'test-value',
      parentFolderId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.get('parent_folder_id')).toBe(String('test-value'));
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      folderPath: [{ id: 'test-value' }],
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createFromFile({
        file: new ArrayBuffer(0),
        name: 'test-value',
        parentFolderId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createFromFile({
        file: new ArrayBuffer(0),
        name: 'test-value',
        parentFolderId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createFromText sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            folder_path: [{ id: 'test-value' }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.createFromText({
      text: 'test-value',
      name: 'test-value',
      parentFolderId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      text: 'test-value',
      name: 'test-value',
      parent_folder_id: 'test-value',
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      folderPath: [{ id: 'test-value' }],
    });
  });

  it('createFromText decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createFromText({
        text: 'test-value',
        name: 'test-value',
        parentFolderId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createFromText({
        text: 'test-value',
        name: 'test-value',
        parentFolderId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createFolder sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            name: 'test-value',
            folder_path: [{ id: 'test-value' }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.createFolder({
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      parent_folder_id: 'test-value',
      enable_auto_sync: true,
      auto_remove: true,
      minimum_frequency_days: 1,
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      folderPath: [{ id: 'test-value' }],
    });
  });

  it('createFolder decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createFolder({
        name: 'test-value',
        parentFolderId: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        minimumFrequencyDays: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createFolder({
        name: 'test-value',
        parentFolderId: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        minimumFrequencyDays: 1,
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
            metadata: { created_at_unix_secs: 1, last_updated_at_unix_secs: 1, size_bytes: 1 },
            supported_usages: ['prompt'],
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
            },
            folder_parent_id: 'test-value',
            chunking_override: {
              max_chunk_size: 1,
              overlap_percentage: 1,
              custom_separators: ['test-value'],
            },
            folder_path: [{ id: 'test-value', name: 'test-value' }],
            type: 'url',
            url: 'test-value',
            extracted_inner_html: 'test-value',
            content_format: 'html',
            auto_sync_info: {
              minimum_frequency_days: 1,
              auto_remove: true,
              consec_failures: 0,
              next_refresh_by: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { agentId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      type: 'url',
      url: 'test-value',
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { agentId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { agentId: 'test-value' })).rejects.toMatchObject({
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
            metadata: { created_at_unix_secs: 1, last_updated_at_unix_secs: 1, size_bytes: 1 },
            supported_usages: ['prompt'],
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
            },
            folder_parent_id: 'test-value',
            chunking_override: {
              max_chunk_size: 1,
              overlap_percentage: 1,
              custom_separators: ['test-value'],
            },
            folder_path: [{ id: 'test-value', name: 'test-value' }],
            type: 'url',
            url: 'test-value',
            extracted_inner_html: 'test-value',
            content_format: 'html',
            auto_sync_info: {
              minimum_frequency_days: 1,
              auto_remove: true,
              consec_failures: 0,
              next_refresh_by: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      content: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
      tightenOnly: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      content: 'test-value',
      enable_auto_sync: true,
      auto_remove: true,
      minimum_frequency_days: 1,
      tighten_only: true,
    });
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
      supportedUsages: ['prompt'],
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      folderParentId: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      folderPath: [{ id: 'test-value', name: 'test-value' }],
      type: 'url',
      url: 'test-value',
      extractedInnerHtml: 'test-value',
      contentFormat: 'html',
      autoSyncInfo: {
        minimumFrequencyDays: 1,
        autoRemove: true,
        consecFailures: 0,
        nextRefreshBy: 1,
      },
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        content: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        minimumFrequencyDays: 1,
        tightenOnly: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        content: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        minimumFrequencyDays: 1,
        tightenOnly: true,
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { force: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('force')).toBe('true');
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', { force: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', { force: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getChunkingOverride sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            chunking_override: {
              max_chunk_size: 1,
              overlap_percentage: 1,
              custom_separators: ['test-value'],
            },
            effective_chunking_override: {
              max_chunk_size: 1,
              overlap_percentage: 1,
              custom_separators: ['test-value'],
            },
            inherited_chunking_override: {
              max_chunk_size: 1,
              overlap_percentage: 1,
              custom_separators: ['test-value'],
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getChunkingOverride('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      effectiveChunkingOverride: {
        maxChunkSize: 1,
        overlapPercentage: 1,
        customSeparators: ['test-value'],
      },
      inheritedChunkingOverride: {
        maxChunkSize: 1,
        overlapPercentage: 1,
        customSeparators: ['test-value'],
      },
    });
  });

  it('getChunkingOverride decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getChunkingOverride('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getChunkingOverride('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateChunkingOverride sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            chunking_override: {
              max_chunk_size: 1,
              overlap_percentage: 1,
              custom_separators: ['test-value'],
            },
            reindex_queued: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateChunkingOverride('test-value', {
      chunkingOverride: {
        maxChunkSize: 200,
        overlapPercentage: 0,
        customSeparators: ['test-value'],
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      chunking_override: {
        max_chunk_size: 200,
        overlap_percentage: 0,
        custom_separators: ['test-value'],
      },
    });
    expect(result).toEqual({
      id: 'test-value',
      chunkingOverride: { maxChunkSize: 1, overlapPercentage: 1, customSeparators: ['test-value'] },
      reindexQueued: true,
    });
  });

  it('updateChunkingOverride decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateChunkingOverride('test-value', {
        chunkingOverride: {
          maxChunkSize: 200,
          overlapPercentage: 0,
          customSeparators: ['test-value'],
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateChunkingOverride('test-value', {
        chunkingOverride: {
          maxChunkSize: 200,
          overlapPercentage: 0,
          customSeparators: ['test-value'],
        },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getAgents sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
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
            branches: [
              {
                agent_id: 'test-value',
                agent_name: 'test-value',
                branch_id: 'test-value',
                branch_name: 'test-value',
                is_main: true,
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getAgents('test-value', {
      dependentType: 'direct',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('dependent_type')).toBe('direct');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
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
      branches: [
        {
          agentId: 'test-value',
          agentName: 'test-value',
          branchId: 'test-value',
          branchName: 'test-value',
          isMain: true,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('getAgents decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getAgents('test-value', {
        dependentType: 'direct',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getAgents('test-value', {
        dependentType: 'direct',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getBulkAgents sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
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
            branches: [
              {
                agent_id: 'test-value',
                agent_name: 'test-value',
                branch_id: 'test-value',
                branch_name: 'test-value',
                is_main: true,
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getBulkAgents({
      ...{ documentIds: ['test-value'] },
      dependentType: 'direct',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.searchParams.get('dependent_type')).toBe('direct');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ document_ids: ['test-value'] });
    expect(result).toEqual({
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
      branches: [
        {
          agentId: 'test-value',
          agentName: 'test-value',
          branchId: 'test-value',
          branchName: 'test-value',
          isMain: true,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('getBulkAgents decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getBulkAgents({
        ...{ documentIds: ['test-value'] },
        dependentType: 'direct',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getBulkAgents({
        ...{ documentIds: ['test-value'] },
        dependentType: 'direct',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getSourceFileUrl sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ signed_url: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getSourceFileUrl('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ signedUrl: 'test-value' });
  });

  it('getSourceFileUrl decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getSourceFileUrl('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getSourceFileUrl('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('move sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 200 });
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    await service.move('test-value', { moveTo: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ move_to: 'test-value' });
  });

  it('move decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(service.move('test-value', { moveTo: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.move('test-value', { moveTo: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('bulkMove sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 200 });
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    await service.bulkMove({ documentIds: ['test-value'], moveTo: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      document_ids: ['test-value'],
      move_to: 'test-value',
    });
  });

  it('bulkMove decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.bulkMove({ documentIds: ['test-value'], moveTo: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.bulkMove({ documentIds: ['test-value'], moveTo: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('bulkDelete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ key: { status: 'success', data: { id: 'test-value' } } }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);
    const result = await service.bulkDelete({ documentIds: ['test-value'], force: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ document_ids: ['test-value'], force: true });
    expect(result).toEqual({ key: { status: 'success', data: { id: 'test-value' } } });
  });

  it('bulkDelete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.bulkDelete({ documentIds: ['test-value'], force: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.bulkDelete({ documentIds: ['test-value'], force: true }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

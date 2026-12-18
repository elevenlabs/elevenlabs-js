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
import { DocumentClient } from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/document/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('DocumentClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('updateFile sends the real wire request and decodes the response', async () => {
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

    const service = new DocumentClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateFile('test-value', { file: new ArrayBuffer(0) });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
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

  it('updateFile decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateFile('test-value', { file: new ArrayBuffer(0) }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateFile('test-value', { file: new ArrayBuffer(0) }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('refresh sends the real wire request and decodes the response', async () => {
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

    const service = new DocumentClient({ baseUrl } as BaseClientOptions);
    const result = await service.refresh('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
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

  it('refresh decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentClient({ baseUrl } as BaseClientOptions);

    await expect(service.refresh('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.refresh('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('computeRagIndex sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            model: 'e5_mistral_7b_instruct',
            status: 'new',
            progress_percentage: 1,
            document_model_index_usage: { used_bytes: 1 },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DocumentClient({ baseUrl } as BaseClientOptions);
    const result = await service.computeRagIndex('test-value', { model: 'e5_mistral_7b_instruct' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ model: 'e5_mistral_7b_instruct' });
    expect(result).toEqual({
      id: 'test-value',
      model: 'e5_mistral_7b_instruct',
      status: 'new',
      progressPercentage: 1,
      documentModelIndexUsage: { usedBytes: 1 },
    });
  });

  it('computeRagIndex decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new DocumentClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.computeRagIndex('test-value', { model: 'e5_mistral_7b_instruct' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.computeRagIndex('test-value', { model: 'e5_mistral_7b_instruct' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

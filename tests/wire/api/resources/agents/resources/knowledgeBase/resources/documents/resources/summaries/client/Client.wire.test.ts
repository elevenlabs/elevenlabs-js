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
import { SummariesClient } from '../../../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/summaries/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SummariesClient (wire)', () => {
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
            key: {
              status: 'success',
              data: {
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
                dependent_agents: [
                  {
                    referenced_resource_ids: ['test-value'],
                    id: 'test-value',
                    name: 'test-value',
                    created_at_unix_secs: 1,
                    access_level: 'admin',
                    type: 'available',
                  },
                ],
                type: 'url',
                url: 'test-value',
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SummariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get({ documentIds: [] });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    // 'document_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('document_ids')).toBe(false);
    expect(result).toEqual({
      key: {
        status: 'success',
        data: {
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
          dependentAgents: [
            {
              referencedResourceIds: ['test-value'],
              id: 'test-value',
              name: 'test-value',
              createdAtUnixSecs: 1,
              accessLevel: 'admin',
              type: 'available',
            },
          ],
          type: 'url',
          url: 'test-value',
        },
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

    const service = new SummariesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get({ documentIds: [] })).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get({ documentIds: [] })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

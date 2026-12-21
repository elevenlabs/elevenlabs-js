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
import { VersionsClient } from '../../../../../../../../src/api/resources/agents/resources/versions/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('VersionsClient (wire)', () => {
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
            id: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            version_description: 'test-value',
            seq_no_in_branch: 1,
            time_committed_secs: 1,
            parents: {
              in_branch_parent_id: 'test-value',
              out_of_branch_parent_id: 'test-value',
              merged_into_branch_id: 'test-value',
              merged_from_branch_id: 'test-value',
              merged_from_version_id: 'test-value',
              rebased_from_version_id: 'test-value',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            merged_authors: [
              {
                is_creator: true,
                creator_name: 'test-value',
                creator_email: 'test-value',
                role: 'admin',
                anonymous_access_level_override: 'admin',
                access_source: 'creator',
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

    const service = new VersionsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      versionDescription: 'test-value',
      seqNoInBranch: 1,
      timeCommittedSecs: 1,
      parents: {
        inBranchParentId: 'test-value',
        outOfBranchParentId: 'test-value',
        mergedIntoBranchId: 'test-value',
        mergedFromBranchId: 'test-value',
        mergedFromVersionId: 'test-value',
        rebasedFromVersionId: 'test-value',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      mergedAuthors: [
        {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
          anonymousAccessLevelOverride: 'admin',
          accessSource: 'creator',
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

    const service = new VersionsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

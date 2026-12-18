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
import { MergeProposalsClient } from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('MergeProposalsClient (wire)', () => {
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
            results: [
              {
                id: 'test-value',
                agent_id: 'test-value',
                source_branch_id: 'test-value',
                target_branch_id: 'test-value',
                source_tip_version_id_at_creation: 'test-value',
                title: 'test-value',
                description: 'test-value',
                requested_reviewer_user_ids: ['test-value'],
                reviews: [
                  {
                    user_id: 'test-value',
                    state: 'approved',
                    submitted_at: 1,
                    comment: 'test-value',
                  },
                ],
                comments: [
                  { id: 'test-value', user_id: 'test-value', body: 'test-value', created_at: 1 },
                ],
                outcome: { status: 'open' },
                created_at: 1,
                updated_at: 1,
                author_user_id: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      status: 'open',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      search: 'test-value',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('status')).toBe('open');
    expect(parsedUrl.searchParams.get('source_branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('target_branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      results: [
        {
          id: 'test-value',
          agentId: 'test-value',
          sourceBranchId: 'test-value',
          targetBranchId: 'test-value',
          sourceTipVersionIdAtCreation: 'test-value',
          title: 'test-value',
          description: 'test-value',
          requestedReviewerUserIds: ['test-value'],
          reviews: [
            { userId: 'test-value', state: 'approved', submittedAt: 1, comment: 'test-value' },
          ],
          comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
          outcome: { status: 'open' },
          createdAt: 1,
          updatedAt: 1,
          authorUserId: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', {
        status: 'open',
        sourceBranchId: 'test-value',
        targetBranchId: 'test-value',
        search: 'test-value',
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', {
        status: 'open',
        sourceBranchId: 'test-value',
        targetBranchId: 'test-value',
        search: 'test-value',
        pageSize: 1,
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
        return new Response(JSON.stringify({ created_merge_proposal_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      issueId: 'test-value',
      triageTicketId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      source_branch_id: 'test-value',
      target_branch_id: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requested_reviewer_user_ids: ['test-value'],
      issue_id: 'test-value',
      triage_ticket_id: 'test-value',
    });
    expect(result).toEqual({ createdMergeProposalId: 'test-value' });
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        sourceBranchId: 'test-value',
        targetBranchId: 'test-value',
        title: 'test-value',
        description: 'test-value',
        requestedReviewerUserIds: ['test-value'],
        issueId: 'test-value',
        triageTicketId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        sourceBranchId: 'test-value',
        targetBranchId: 'test-value',
        title: 'test-value',
        description: 'test-value',
        requestedReviewerUserIds: ['test-value'],
        issueId: 'test-value',
        triageTicketId: 'test-value',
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
            agent_id: 'test-value',
            source_branch_id: 'test-value',
            target_branch_id: 'test-value',
            source_tip_version_id_at_creation: 'test-value',
            title: 'test-value',
            description: 'test-value',
            requested_reviewer_user_ids: ['test-value'],
            reviews: [
              {
                user_id: 'test-value',
                state: 'approved',
                submitted_at: 1,
                comment: 'test-value',
                reviewer_role: 'admin',
              },
            ],
            comments: [
              { id: 'test-value', user_id: 'test-value', body: 'test-value', created_at: 1 },
            ],
            outcome: { status: 'open' },
            created_at: 1,
            updated_at: 1,
            author_user_id: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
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
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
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
            agent_id: 'test-value',
            source_branch_id: 'test-value',
            target_branch_id: 'test-value',
            source_tip_version_id_at_creation: 'test-value',
            title: 'test-value',
            description: 'test-value',
            requested_reviewer_user_ids: ['test-value'],
            reviews: [
              {
                user_id: 'test-value',
                state: 'approved',
                submitted_at: 1,
                comment: 'test-value',
                reviewer_role: 'admin',
              },
            ],
            comments: [
              { id: 'test-value', user_id: 'test-value', body: 'test-value', created_at: 1 },
            ],
            outcome: { status: 'open' },
            created_at: 1,
            updated_at: 1,
            author_user_id: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', {
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      close: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      title: 'test-value',
      description: 'test-value',
      requested_reviewer_user_ids: ['test-value'],
      close: true,
    });
    expect(result).toEqual({
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', {
        title: 'test-value',
        description: 'test-value',
        requestedReviewerUserIds: ['test-value'],
        close: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', {
        title: 'test-value',
        description: 'test-value',
        requestedReviewerUserIds: ['test-value'],
        close: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('submitReview sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            agent_id: 'test-value',
            source_branch_id: 'test-value',
            target_branch_id: 'test-value',
            source_tip_version_id_at_creation: 'test-value',
            title: 'test-value',
            description: 'test-value',
            requested_reviewer_user_ids: ['test-value'],
            reviews: [
              {
                user_id: 'test-value',
                state: 'approved',
                submitted_at: 1,
                comment: 'test-value',
                reviewer_role: 'admin',
              },
            ],
            comments: [
              { id: 'test-value', user_id: 'test-value', body: 'test-value', created_at: 1 },
            ],
            outcome: { status: 'open' },
            created_at: 1,
            updated_at: 1,
            author_user_id: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
    const result = await service.submitReview('test-value', 'test-value', {
      state: 'approved',
      comment: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ state: 'approved', comment: 'test-value' });
    expect(result).toEqual({
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('submitReview decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.submitReview('test-value', 'test-value', {
        state: 'approved',
        comment: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.submitReview('test-value', 'test-value', {
        state: 'approved',
        comment: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('addComment sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            agent_id: 'test-value',
            source_branch_id: 'test-value',
            target_branch_id: 'test-value',
            source_tip_version_id_at_creation: 'test-value',
            title: 'test-value',
            description: 'test-value',
            requested_reviewer_user_ids: ['test-value'],
            reviews: [
              {
                user_id: 'test-value',
                state: 'approved',
                submitted_at: 1,
                comment: 'test-value',
                reviewer_role: 'admin',
              },
            ],
            comments: [
              { id: 'test-value', user_id: 'test-value', body: 'test-value', created_at: 1 },
            ],
            outcome: { status: 'open' },
            created_at: 1,
            updated_at: 1,
            author_user_id: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
    const result = await service.addComment('test-value', 'test-value', { body: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ body: 'test-value' });
    expect(result).toEqual({
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('addComment decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.addComment('test-value', 'test-value', { body: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.addComment('test-value', 'test-value', { body: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('merge sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            agent_id: 'test-value',
            source_branch_id: 'test-value',
            target_branch_id: 'test-value',
            source_tip_version_id_at_creation: 'test-value',
            title: 'test-value',
            description: 'test-value',
            requested_reviewer_user_ids: ['test-value'],
            reviews: [
              {
                user_id: 'test-value',
                state: 'approved',
                submitted_at: 1,
                comment: 'test-value',
                reviewer_role: 'admin',
              },
            ],
            comments: [
              { id: 'test-value', user_id: 'test-value', body: 'test-value', created_at: 1 },
            ],
            outcome: { status: 'open' },
            created_at: 1,
            updated_at: 1,
            author_user_id: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);
    const result = await service.merge('test-value', 'test-value', {
      archiveSourceBranch: true,
      force: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ archive_source_branch: true, force: true });
    expect(result).toEqual({
      id: 'test-value',
      agentId: 'test-value',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      sourceTipVersionIdAtCreation: 'test-value',
      title: 'test-value',
      description: 'test-value',
      requestedReviewerUserIds: ['test-value'],
      reviews: [
        {
          userId: 'test-value',
          state: 'approved',
          submittedAt: 1,
          comment: 'test-value',
          reviewerRole: 'admin',
        },
      ],
      comments: [{ id: 'test-value', userId: 'test-value', body: 'test-value', createdAt: 1 }],
      outcome: { status: 'open' },
      createdAt: 1,
      updatedAt: 1,
      authorUserId: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
    });
  });

  it('merge decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MergeProposalsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.merge('test-value', 'test-value', { archiveSourceBranch: true, force: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.merge('test-value', 'test-value', { archiveSourceBranch: true, force: true }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

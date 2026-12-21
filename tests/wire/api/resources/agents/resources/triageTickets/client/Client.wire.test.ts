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
import { TriageTicketsClient } from '../../../../../../../../src/api/resources/agents/resources/triageTickets/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TriageTicketsClient (wire)', () => {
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
            issues: [
              {
                issue_id: 'test-value',
                agentqa_ticket_id: 'test-value',
                workspace_id: 'test-value',
                owner_user_id: 'test-value',
                agent_id: 'test-value',
                needs_clustering: true,
                title: 'test-value',
                issue_type: {},
                labels: ['test-value'],
                conversation_ids: ['test-value'],
                first_seen_unix_secs: 1,
                last_seen_unix_secs: 1,
                qa_comment: 'test-value',
                comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                ticket_comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                turn_comments: [
                  {
                    turn_index: 1,
                    comment: 'test-value',
                    created_at_unix_secs: 1,
                    owner_user_id: 'test-value',
                  },
                ],
                status: 'open',
                priority: 'low',
                priority_changes: [
                  { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                status_changes: [
                  { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                merged_into_issue_id: 'test-value',
                merged_into_ticket_id: 'test-value',
                source: 'qa',
                assignee_user_id: 'test-value',
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                search_match: {
                  field: 'title',
                  snippet: 'test-value',
                  highlight_start: 1,
                  highlight_end: 1,
                  turn_index: 1,
                },
              },
            ],
            agent_conversation_tickets: [
              {
                issue_id: 'test-value',
                agentqa_ticket_id: 'test-value',
                workspace_id: 'test-value',
                owner_user_id: 'test-value',
                agent_id: 'test-value',
                needs_clustering: true,
                title: 'test-value',
                issue_type: {},
                labels: ['test-value'],
                conversation_ids: ['test-value'],
                first_seen_unix_secs: 1,
                last_seen_unix_secs: 1,
                qa_comment: 'test-value',
                comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                ticket_comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                turn_comments: [
                  {
                    turn_index: 1,
                    comment: 'test-value',
                    created_at_unix_secs: 1,
                    owner_user_id: 'test-value',
                  },
                ],
                status: 'open',
                priority: 'low',
                priority_changes: [
                  { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                status_changes: [
                  { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                merged_into_issue_id: 'test-value',
                merged_into_ticket_id: 'test-value',
                source: 'qa',
                assignee_user_id: 'test-value',
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                search_match: {
                  field: 'title',
                  snippet: 'test-value',
                  highlight_start: 1,
                  highlight_end: 1,
                  turn_index: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      pageSize: 1,
      conversationId: 'test-value',
      status: 'open',
      sources: [],
      priorities: [],
      sortBy: 'created_at',
      ownerUserId: 'test-value',
      assigneeUserId: 'test-value',
      label: 'test-value',
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('conversation_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('status')).toBe('open');
    // 'sources' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('sources')).toBe(false);
    // 'priorities' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('priorities')).toBe(false);
    expect(parsedUrl.searchParams.get('sort_by')).toBe('created_at');
    expect(parsedUrl.searchParams.get('owner_user_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('assignee_user_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('label')).toBe('test-value');
    expect(parsedUrl.searchParams.get('merged_into_issue_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('merged_into_ticket_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      issues: [
        {
          issueId: 'test-value',
          agentqaTicketId: 'test-value',
          workspaceId: 'test-value',
          ownerUserId: 'test-value',
          agentId: 'test-value',
          needsClustering: true,
          title: 'test-value',
          issueType: {},
          labels: ['test-value'],
          conversationIds: ['test-value'],
          firstSeenUnixSecs: 1,
          lastSeenUnixSecs: 1,
          qaComment: 'test-value',
          comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
          statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
          mergedIntoIssueId: 'test-value',
          mergedIntoTicketId: 'test-value',
          source: 'qa',
          assigneeUserId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          searchMatch: {
            field: 'title',
            snippet: 'test-value',
            highlightStart: 1,
            highlightEnd: 1,
            turnIndex: 1,
          },
        },
      ],
      agentConversationTickets: [
        {
          issueId: 'test-value',
          agentqaTicketId: 'test-value',
          workspaceId: 'test-value',
          ownerUserId: 'test-value',
          agentId: 'test-value',
          needsClustering: true,
          title: 'test-value',
          issueType: {},
          labels: ['test-value'],
          conversationIds: ['test-value'],
          firstSeenUnixSecs: 1,
          lastSeenUnixSecs: 1,
          qaComment: 'test-value',
          comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
          statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
          mergedIntoIssueId: 'test-value',
          mergedIntoTicketId: 'test-value',
          source: 'qa',
          assigneeUserId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          searchMatch: {
            field: 'title',
            snippet: 'test-value',
            highlightStart: 1,
            highlightEnd: 1,
            turnIndex: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', {
        pageSize: 1,
        conversationId: 'test-value',
        status: 'open',
        sources: [],
        priorities: [],
        sortBy: 'created_at',
        ownerUserId: 'test-value',
        assigneeUserId: 'test-value',
        label: 'test-value',
        mergedIntoIssueId: 'test-value',
        mergedIntoTicketId: 'test-value',
        search: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', {
        pageSize: 1,
        conversationId: 'test-value',
        status: 'open',
        sources: [],
        priorities: [],
        sortBy: 'created_at',
        ownerUserId: 'test-value',
        assigneeUserId: 'test-value',
        label: 'test-value',
        mergedIntoIssueId: 'test-value',
        mergedIntoTicketId: 'test-value',
        search: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createManual sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.createManual('test-value', {
      title: 'test-value',
      qaComment: 'test-value',
      priority: 'low',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      title: 'test-value',
      qa_comment: 'test-value',
      priority: 'low',
    });
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    });
  });

  it('createManual decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createManual('test-value', {
        title: 'test-value',
        qaComment: 'test-value',
        priority: 'low',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createManual('test-value', {
        title: 'test-value',
        qaComment: 'test-value',
        priority: 'low',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('listForWorkspace sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            issues: [
              {
                issue_id: 'test-value',
                agentqa_ticket_id: 'test-value',
                workspace_id: 'test-value',
                owner_user_id: 'test-value',
                agent_id: 'test-value',
                needs_clustering: true,
                title: 'test-value',
                issue_type: {},
                labels: ['test-value'],
                conversation_ids: ['test-value'],
                first_seen_unix_secs: 1,
                last_seen_unix_secs: 1,
                qa_comment: 'test-value',
                comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                ticket_comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                turn_comments: [
                  {
                    turn_index: 1,
                    comment: 'test-value',
                    created_at_unix_secs: 1,
                    owner_user_id: 'test-value',
                  },
                ],
                status: 'open',
                priority: 'low',
                priority_changes: [
                  { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                status_changes: [
                  { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                merged_into_issue_id: 'test-value',
                merged_into_ticket_id: 'test-value',
                source: 'qa',
                assignee_user_id: 'test-value',
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                search_match: {
                  field: 'title',
                  snippet: 'test-value',
                  highlight_start: 1,
                  highlight_end: 1,
                  turn_index: 1,
                },
              },
            ],
            agent_conversation_tickets: [
              {
                issue_id: 'test-value',
                agentqa_ticket_id: 'test-value',
                workspace_id: 'test-value',
                owner_user_id: 'test-value',
                agent_id: 'test-value',
                needs_clustering: true,
                title: 'test-value',
                issue_type: {},
                labels: ['test-value'],
                conversation_ids: ['test-value'],
                first_seen_unix_secs: 1,
                last_seen_unix_secs: 1,
                qa_comment: 'test-value',
                comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                ticket_comments: [
                  { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
                ],
                turn_comments: [
                  {
                    turn_index: 1,
                    comment: 'test-value',
                    created_at_unix_secs: 1,
                    owner_user_id: 'test-value',
                  },
                ],
                status: 'open',
                priority: 'low',
                priority_changes: [
                  { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                status_changes: [
                  { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
                ],
                merged_into_issue_id: 'test-value',
                merged_into_ticket_id: 'test-value',
                source: 'qa',
                assignee_user_id: 'test-value',
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                search_match: {
                  field: 'title',
                  snippet: 'test-value',
                  highlight_start: 1,
                  highlight_end: 1,
                  turn_index: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.listForWorkspace({
      pageSize: 1,
      agentId: 'test-value',
      conversationId: 'test-value',
      status: 'open',
      sources: [],
      priorities: [],
      sortBy: 'created_at',
      ownerUserId: 'test-value',
      assigneeUserId: 'test-value',
      label: 'test-value',
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('conversation_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('status')).toBe('open');
    // 'sources' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('sources')).toBe(false);
    // 'priorities' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('priorities')).toBe(false);
    expect(parsedUrl.searchParams.get('sort_by')).toBe('created_at');
    expect(parsedUrl.searchParams.get('owner_user_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('assignee_user_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('label')).toBe('test-value');
    expect(parsedUrl.searchParams.get('merged_into_issue_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('merged_into_ticket_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      issues: [
        {
          issueId: 'test-value',
          agentqaTicketId: 'test-value',
          workspaceId: 'test-value',
          ownerUserId: 'test-value',
          agentId: 'test-value',
          needsClustering: true,
          title: 'test-value',
          issueType: {},
          labels: ['test-value'],
          conversationIds: ['test-value'],
          firstSeenUnixSecs: 1,
          lastSeenUnixSecs: 1,
          qaComment: 'test-value',
          comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
          statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
          mergedIntoIssueId: 'test-value',
          mergedIntoTicketId: 'test-value',
          source: 'qa',
          assigneeUserId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          searchMatch: {
            field: 'title',
            snippet: 'test-value',
            highlightStart: 1,
            highlightEnd: 1,
            turnIndex: 1,
          },
        },
      ],
      agentConversationTickets: [
        {
          issueId: 'test-value',
          agentqaTicketId: 'test-value',
          workspaceId: 'test-value',
          ownerUserId: 'test-value',
          agentId: 'test-value',
          needsClustering: true,
          title: 'test-value',
          issueType: {},
          labels: ['test-value'],
          conversationIds: ['test-value'],
          firstSeenUnixSecs: 1,
          lastSeenUnixSecs: 1,
          qaComment: 'test-value',
          comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
          ticketComments: [
            { comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
          ],
          turnComments: [
            {
              turnIndex: 1,
              comment: 'test-value',
              createdAtUnixSecs: 1,
              ownerUserId: 'test-value',
            },
          ],
          status: 'open',
          priority: 'low',
          priorityChanges: [
            { priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 },
          ],
          statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
          mergedIntoIssueId: 'test-value',
          mergedIntoTicketId: 'test-value',
          source: 'qa',
          assigneeUserId: 'test-value',
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          searchMatch: {
            field: 'title',
            snippet: 'test-value',
            highlightStart: 1,
            highlightEnd: 1,
            turnIndex: 1,
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('listForWorkspace decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.listForWorkspace({
        pageSize: 1,
        agentId: 'test-value',
        conversationId: 'test-value',
        status: 'open',
        sources: [],
        priorities: [],
        sortBy: 'created_at',
        ownerUserId: 'test-value',
        assigneeUserId: 'test-value',
        label: 'test-value',
        mergedIntoIssueId: 'test-value',
        mergedIntoTicketId: 'test-value',
        search: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.listForWorkspace({
        pageSize: 1,
        agentId: 'test-value',
        conversationId: 'test-value',
        status: 'open',
        sources: [],
        priorities: [],
        sortBy: 'created_at',
        ownerUserId: 'test-value',
        assigneeUserId: 'test-value',
        label: 'test-value',
        mergedIntoIssueId: 'test-value',
        mergedIntoTicketId: 'test-value',
        search: 'test-value',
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
        return new Response(
          JSON.stringify({
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      conversationId: 'test-value',
      title: 'test-value',
      qaComment: 'test-value',
      turnComments: [{ turnIndex: 0, comment: 'test-value' }],
      priority: 'low',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      conversation_id: 'test-value',
      title: 'test-value',
      qa_comment: 'test-value',
      turn_comments: [{ turn_index: 0, comment: 'test-value' }],
      priority: 'low',
    });
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        conversationId: 'test-value',
        title: 'test-value',
        qaComment: 'test-value',
        turnComments: [{ turnIndex: 0, comment: 'test-value' }],
        priority: 'low',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        conversationId: 'test-value',
        title: 'test-value',
        qaComment: 'test-value',
        turnComments: [{ turnIndex: 0, comment: 'test-value' }],
        priority: 'low',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('listAssignableUsers sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify([
            {
              user_id: 'test-value',
              email: 'test-value',
              first_name: 'test-value',
              is_service_account: true,
              has_access: true,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.listAssignableUsers('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual([
      {
        userId: 'test-value',
        email: 'test-value',
        firstName: 'test-value',
        isServiceAccount: true,
        hasAccess: true,
      },
    ]);
  });

  it('listAssignableUsers decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(service.listAssignableUsers('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.listAssignableUsers('test-value')).rejects.toMatchObject({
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
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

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
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      title: 'test-value',
      qaComment: 'test-value',
      status: 'open',
      assigneeUserId: 'test-value',
      priority: 'low',
      labels: ['test-value'],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      title: 'test-value',
      qa_comment: 'test-value',
      status: 'open',
      assignee_user_id: 'test-value',
      priority: 'low',
      labels: ['test-value'],
    });
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        title: 'test-value',
        qaComment: 'test-value',
        status: 'open',
        assigneeUserId: 'test-value',
        priority: 'low',
        labels: ['test-value'],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        title: 'test-value',
        qaComment: 'test-value',
        status: 'open',
        assigneeUserId: 'test-value',
        priority: 'low',
        labels: ['test-value'],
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
        return new Response(null, { status: 204 });
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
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
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.addComment('test-value', { comment: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ comment: 'test-value' });
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.addComment('test-value', { comment: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.addComment('test-value', { comment: 'test-value' })).rejects.toMatchObject(
      { body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] } },
    );
  });

  it('merge sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.merge('test-value', {
      sourceIssueIds: ['test-value'],
      sourceTicketIds: ['test-value'],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      source_issue_ids: ['test-value'],
      source_ticket_ids: ['test-value'],
    });
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.merge('test-value', {
        sourceIssueIds: ['test-value'],
        sourceTicketIds: ['test-value'],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.merge('test-value', {
        sourceIssueIds: ['test-value'],
        sourceTicketIds: ['test-value'],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('addTurnComment sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            issue_id: 'test-value',
            agentqa_ticket_id: 'test-value',
            workspace_id: 'test-value',
            owner_user_id: 'test-value',
            agent_id: 'test-value',
            needs_clustering: true,
            title: 'test-value',
            issue_type: {},
            labels: ['test-value'],
            conversation_ids: ['test-value'],
            first_seen_unix_secs: 1,
            last_seen_unix_secs: 1,
            qa_comment: 'test-value',
            comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            ticket_comments: [
              { comment: 'test-value', created_at_unix_secs: 1, owner_user_id: 'test-value' },
            ],
            turn_comments: [
              {
                turn_index: 1,
                comment: 'test-value',
                created_at_unix_secs: 1,
                owner_user_id: 'test-value',
              },
            ],
            status: 'open',
            priority: 'low',
            priority_changes: [
              { priority: 'low', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            status_changes: [
              { status: 'open', changed_by_user_id: 'test-value', changed_at_unix_secs: 1 },
            ],
            merged_into_issue_id: 'test-value',
            merged_into_ticket_id: 'test-value',
            source: 'qa',
            assignee_user_id: 'test-value',
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            search_match: {
              field: 'title',
              snippet: 'test-value',
              highlight_start: 1,
              highlight_end: 1,
              turn_index: 1,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.addTurnComment('test-value', {
      turnIndex: 0,
      comment: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ turn_index: 0, comment: 'test-value' });
    expect(result).toEqual({
      issueId: 'test-value',
      agentqaTicketId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      agentId: 'test-value',
      needsClustering: true,
      title: 'test-value',
      issueType: {},
      labels: ['test-value'],
      conversationIds: ['test-value'],
      firstSeenUnixSecs: 1,
      lastSeenUnixSecs: 1,
      qaComment: 'test-value',
      comments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      ticketComments: [{ comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' }],
      turnComments: [
        { turnIndex: 1, comment: 'test-value', createdAtUnixSecs: 1, ownerUserId: 'test-value' },
      ],
      status: 'open',
      priority: 'low',
      priorityChanges: [{ priority: 'low', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      statusChanges: [{ status: 'open', changedByUserId: 'test-value', changedAtUnixSecs: 1 }],
      mergedIntoIssueId: 'test-value',
      mergedIntoTicketId: 'test-value',
      source: 'qa',
      assigneeUserId: 'test-value',
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      searchMatch: {
        field: 'title',
        snippet: 'test-value',
        highlightStart: 1,
        highlightEnd: 1,
        turnIndex: 1,
      },
    });
  });

  it('addTurnComment decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TriageTicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.addTurnComment('test-value', { turnIndex: 0, comment: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.addTurnComment('test-value', { turnIndex: 0, comment: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

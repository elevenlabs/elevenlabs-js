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
import { TicketsClient } from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TicketsClient (wire)', () => {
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
                subject: 'test-value',
                status: 'open',
                priority: 'low',
                requester: {
                  id: 'test-value',
                  first_name: 'test-value',
                  last_name: 'test-value',
                  full_name: 'test-value',
                  email: 'test-value',
                },
                assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
                secondary_assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
                subscribers: [
                  {
                    type: 'human_agent',
                    id: 'test-value',
                    name: 'test-value',
                    email: 'test-value',
                  },
                ],
                tag_ids: ['test-value'],
                sla: {
                  metric: 'first_response',
                  duration_secs: 1,
                  started_at_unix_secs: 1,
                  due_at_unix_secs: 1,
                },
                deadline_at_unix_secs: 1,
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 1,
      cursor: 'test-value',
      search: 'test-value',
      status: [],
      priority: [],
      slaStatus: [],
      deadlineStatus: [],
      requesterUserId: [],
      assigneeId: [],
      tagIds: [],
      unassigned: true,
      sortBy: 'updated_at',
      sortDirection: 'asc',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    // 'status' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('status')).toBe(false);
    // 'priority' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('priority')).toBe(false);
    // 'sla_status' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('sla_status')).toBe(false);
    // 'deadline_status' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('deadline_status')).toBe(false);
    // 'requester_user_id' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('requester_user_id')).toBe(false);
    // 'assignee_id' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('assignee_id')).toBe(false);
    // 'tag_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('tag_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('unassigned')).toBe('true');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('updated_at');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(result).toEqual({
      results: [
        {
          id: 'test-value',
          subject: 'test-value',
          status: 'open',
          priority: 'low',
          requester: {
            id: 'test-value',
            firstName: 'test-value',
            lastName: 'test-value',
            fullName: 'test-value',
            email: 'test-value',
          },
          assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
          secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
          subscribers: [
            { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
          ],
          tagIds: ['test-value'],
          sla: {
            metric: 'first_response',
            durationSecs: 1,
            startedAtUnixSecs: 1,
            dueAtUnixSecs: 1,
          },
          deadlineAtUnixSecs: 1,
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 1,
        cursor: 'test-value',
        search: 'test-value',
        status: [],
        priority: [],
        slaStatus: [],
        deadlineStatus: [],
        requesterUserId: [],
        assigneeId: [],
        tagIds: [],
        unassigned: true,
        sortBy: 'updated_at',
        sortDirection: 'asc',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 1,
        cursor: 'test-value',
        search: 'test-value',
        status: [],
        priority: [],
        slaStatus: [],
        deadlineStatus: [],
        requesterUserId: [],
        assigneeId: [],
        tagIds: [],
        unassigned: true,
        sortBy: 'updated_at',
        sortDirection: 'asc',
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
            id: 'test-value',
            subject: 'test-value',
            description: 'test-value',
            status: 'open',
            priority: 'low',
            requester: {
              id: 'test-value',
              first_name: 'test-value',
              last_name: 'test-value',
              full_name: 'test-value',
              email: 'test-value',
            },
            tag_ids: ['test-value'],
            assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
            secondary_assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
            subscribers: [
              { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
            ],
            sla: {
              metric: 'first_response',
              duration_secs: 1,
              started_at_unix_secs: 1,
              due_at_unix_secs: 1,
            },
            deadline_at_unix_secs: 1,
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            events: [
              {
                id: 'test-value',
                visibility: 'public',
                author: {
                  id: 'test-value',
                  first_name: 'test-value',
                  last_name: 'test-value',
                  full_name: 'test-value',
                  email: 'test-value',
                  type: 'requester',
                },
                created_at_unix_secs: 1,
                type: 'message',
                body: 'test-value',
              },
            ],
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      requester: { value: 'test-value', type: 'user_id' },
      author: { type: 'requester' },
      subject: 'test-value',
      description: 'test-value',
      priority: 'low',
      deadline_at_unix_secs: 1,
      tag_ids: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondary_assignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    });
    expect(result).toEqual({
      id: 'test-value',
      subject: 'test-value',
      description: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      tagIds: ['test-value'],
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      events: [
        {
          id: 'test-value',
          visibility: 'public',
          author: {
            id: 'test-value',
            firstName: 'test-value',
            lastName: 'test-value',
            fullName: 'test-value',
            email: 'test-value',
            type: 'requester',
          },
          createdAtUnixSecs: 1,
          type: 'message',
          body: 'test-value',
        },
      ],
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        requester: { value: 'test-value', type: 'user_id' },
        author: { type: 'requester' },
        subject: 'test-value',
        description: 'test-value',
        priority: 'low',
        deadlineAtUnixSecs: 1,
        tagIds: ['test-value'],
        assignee: { id: 'test-value', type: 'ai_agent' },
        secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
        subscribers: [{ type: 'human_agent', id: 'test-value' }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        requester: { value: 'test-value', type: 'user_id' },
        author: { type: 'requester' },
        subject: 'test-value',
        description: 'test-value',
        priority: 'low',
        deadlineAtUnixSecs: 1,
        tagIds: ['test-value'],
        assignee: { id: 'test-value', type: 'ai_agent' },
        secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
        subscribers: [{ type: 'human_agent', id: 'test-value' }],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createMessage sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            ticket_id: 'test-value',
            event: {
              id: 'test-value',
              visibility: 'public',
              author: {
                id: 'test-value',
                first_name: 'test-value',
                last_name: 'test-value',
                full_name: 'test-value',
                email: 'test-value',
                type: 'requester',
              },
              created_at_unix_secs: 1,
              type: 'message',
              body: 'test-value',
            },
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.createMessage('test-value', {
      author: { type: 'requester' },
      body: 'test-value',
      visibility: 'public',
      status: 'open',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      author: { type: 'requester' },
      body: 'test-value',
      visibility: 'public',
      status: 'open',
    });
    expect(result).toEqual({
      ticketId: 'test-value',
      event: {
        id: 'test-value',
        visibility: 'public',
        author: {
          id: 'test-value',
          firstName: 'test-value',
          lastName: 'test-value',
          fullName: 'test-value',
          email: 'test-value',
          type: 'requester',
        },
        createdAtUnixSecs: 1,
        type: 'message',
        body: 'test-value',
      },
    });
  });

  it('createMessage decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createMessage('test-value', {
        author: { type: 'requester' },
        body: 'test-value',
        visibility: 'public',
        status: 'open',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createMessage('test-value', {
        author: { type: 'requester' },
        body: 'test-value',
        visibility: 'public',
        status: 'open',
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
            subject: 'test-value',
            description: 'test-value',
            status: 'open',
            priority: 'low',
            requester: {
              id: 'test-value',
              first_name: 'test-value',
              last_name: 'test-value',
              full_name: 'test-value',
              email: 'test-value',
            },
            tag_ids: ['test-value'],
            assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
            secondary_assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
            subscribers: [
              { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
            ],
            sla: {
              metric: 'first_response',
              duration_secs: 1,
              started_at_unix_secs: 1,
              due_at_unix_secs: 1,
            },
            deadline_at_unix_secs: 1,
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            events: [
              {
                id: 'test-value',
                visibility: 'public',
                author: {
                  id: 'test-value',
                  first_name: 'test-value',
                  last_name: 'test-value',
                  full_name: 'test-value',
                  email: 'test-value',
                  type: 'requester',
                },
                created_at_unix_secs: 1,
                type: 'message',
                body: 'test-value',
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      subject: 'test-value',
      description: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      tagIds: ['test-value'],
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      events: [
        {
          id: 'test-value',
          visibility: 'public',
          author: {
            id: 'test-value',
            firstName: 'test-value',
            lastName: 'test-value',
            fullName: 'test-value',
            email: 'test-value',
            type: 'requester',
          },
          createdAtUnixSecs: 1,
          type: 'message',
          body: 'test-value',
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);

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
            subject: 'test-value',
            description: 'test-value',
            status: 'open',
            priority: 'low',
            requester: {
              id: 'test-value',
              first_name: 'test-value',
              last_name: 'test-value',
              full_name: 'test-value',
              email: 'test-value',
            },
            tag_ids: ['test-value'],
            assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
            secondary_assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
            subscribers: [
              { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
            ],
            sla: {
              metric: 'first_response',
              duration_secs: 1,
              started_at_unix_secs: 1,
              due_at_unix_secs: 1,
            },
            deadline_at_unix_secs: 1,
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            events: [
              {
                id: 'test-value',
                visibility: 'public',
                author: {
                  id: 'test-value',
                  first_name: 'test-value',
                  last_name: 'test-value',
                  full_name: 'test-value',
                  email: 'test-value',
                  type: 'requester',
                },
                created_at_unix_secs: 1,
                type: 'message',
                body: 'test-value',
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadlineAtUnixSecs: 1,
      tagIds: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      archived: true,
      subject: 'test-value',
      status: 'open',
      priority: 'low',
      deadline_at_unix_secs: 1,
      tag_ids: ['test-value'],
      assignee: { id: 'test-value', type: 'ai_agent' },
      secondary_assignee: { id: 'test-value', type: 'ai_agent' },
      subscribers: [{ type: 'human_agent', id: 'test-value' }],
    });
    expect(result).toEqual({
      id: 'test-value',
      subject: 'test-value',
      description: 'test-value',
      status: 'open',
      priority: 'low',
      requester: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
      },
      tagIds: ['test-value'],
      assignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      secondaryAssignee: { type: 'ai_agent', id: 'test-value', name: 'test-value' },
      subscribers: [
        { type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' },
      ],
      sla: { metric: 'first_response', durationSecs: 1, startedAtUnixSecs: 1, dueAtUnixSecs: 1 },
      deadlineAtUnixSecs: 1,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      events: [
        {
          id: 'test-value',
          visibility: 'public',
          author: {
            id: 'test-value',
            firstName: 'test-value',
            lastName: 'test-value',
            fullName: 'test-value',
            email: 'test-value',
            type: 'requester',
          },
          createdAtUnixSecs: 1,
          type: 'message',
          body: 'test-value',
        },
      ],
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

    const service = new TicketsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        archived: true,
        subject: 'test-value',
        status: 'open',
        priority: 'low',
        deadlineAtUnixSecs: 1,
        tagIds: ['test-value'],
        assignee: { id: 'test-value', type: 'ai_agent' },
        secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
        subscribers: [{ type: 'human_agent', id: 'test-value' }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        archived: true,
        subject: 'test-value',
        status: 'open',
        priority: 'low',
        deadlineAtUnixSecs: 1,
        tagIds: ['test-value'],
        assignee: { id: 'test-value', type: 'ai_agent' },
        secondaryAssignee: { id: 'test-value', type: 'ai_agent' },
        subscribers: [{ type: 'human_agent', id: 'test-value' }],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

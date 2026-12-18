import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TicketsClient } from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('TicketsClient', () => {
  it('list builds the expected request', async () => {
    const service = new TicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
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

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/support/tickets');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('status')?.value).toEqual([]);
    expect(request.queryParams.get('priority')?.value).toEqual([]);
    expect(request.queryParams.get('sla_status')?.value).toEqual([]);
    expect(request.queryParams.get('deadline_status')?.value).toEqual([]);
    expect(request.queryParams.get('requester_user_id')?.value).toEqual([]);
    expect(request.queryParams.get('assignee_id')?.value).toEqual([]);
    expect(request.queryParams.get('tag_ids')?.value).toEqual([]);
    expect(request.queryParams.get('unassigned')?.value).toEqual(true);
    expect(request.queryParams.get('sort_by')?.value).toEqual('updated_at');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
  });

  it('create builds the expected request', async () => {
    const service = new TicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/support/tickets');
  });

  it('createMessage builds the expected request', async () => {
    const service = new TicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createMessage('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/support/tickets/{ticket_id}/messages');
    expect(request.pathParams.get('ticket_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new TicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/support/tickets/{ticket_id}');
    expect(request.pathParams.get('ticket_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new TicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/support/tickets/{ticket_id}');
    expect(request.pathParams.get('ticket_id')?.value).toEqual('test-value');
  });
});

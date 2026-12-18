import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TriageTicketsClient } from '../../../../../../../../src/api/resources/agents/resources/triageTickets/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('TriageTicketsClient', () => {
  it('list builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', {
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

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/triage-tickets');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('status')?.value).toEqual('open');
    expect(request.queryParams.get('sources')?.value).toEqual([]);
    expect(request.queryParams.get('priorities')?.value).toEqual([]);
    expect(request.queryParams.get('sort_by')?.value).toEqual('created_at');
    expect(request.queryParams.get('owner_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('assignee_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('label')?.value).toEqual('test-value');
    expect(request.queryParams.get('merged_into_issue_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('merged_into_ticket_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('createManual builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createManual('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/triage-tickets');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('listForWorkspace builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listForWorkspace({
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

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/triage-tickets');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('status')?.value).toEqual('open');
    expect(request.queryParams.get('sources')?.value).toEqual([]);
    expect(request.queryParams.get('priorities')?.value).toEqual([]);
    expect(request.queryParams.get('sort_by')?.value).toEqual('created_at');
    expect(request.queryParams.get('owner_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('assignee_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('label')?.value).toEqual('test-value');
    expect(request.queryParams.get('merged_into_issue_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('merged_into_ticket_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/triage-tickets');
  });

  it('listAssignableUsers builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listAssignableUsers('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/triage-tickets/assignable-users');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/triage-tickets/{agentqa_ticket_id}');
    expect(request.pathParams.get('agentqa_ticket_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/triage-tickets/{agentqa_ticket_id}');
    expect(request.pathParams.get('agentqa_ticket_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/triage-tickets/{agentqa_ticket_id}');
    expect(request.pathParams.get('agentqa_ticket_id')?.value).toEqual('test-value');
  });

  it('addComment builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.addComment('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/triage-tickets/{agentqa_ticket_id}/comments');
    expect(request.pathParams.get('agentqa_ticket_id')?.value).toEqual('test-value');
  });

  it('merge builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.merge('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/triage-tickets/{agentqa_ticket_id}/merge');
    expect(request.pathParams.get('agentqa_ticket_id')?.value).toEqual('test-value');
  });

  it('addTurnComment builds the expected request', async () => {
    const service = new TriageTicketsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.addTurnComment('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/triage-tickets/{agentqa_ticket_id}/turn-comments');
    expect(request.pathParams.get('agentqa_ticket_id')?.value).toEqual('test-value');
  });
});

import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { RealtimeClient } from '../../../../../../../../src/api/resources/agents/resources/realtime/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('RealtimeClient', () => {
  it('listConversationGroups builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listConversationGroups({
      pageSize: 1,
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/realtime/conversation-groups');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('createConversationGroup builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createConversationGroup({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/realtime/conversation-groups');
  });

  it('getConversationGroup builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getConversationGroup('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/realtime/conversation-groups/{conversation_group_id}');
    expect(request.pathParams.get('conversation_group_id')?.value).toEqual('test-value');
  });

  it('updateConversationGroup builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateConversationGroup('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/realtime/conversation-groups/{conversation_group_id}');
    expect(request.pathParams.get('conversation_group_id')?.value).toEqual('test-value');
  });

  it('deleteConversationGroup builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.deleteConversationGroup('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/realtime/conversation-groups/{conversation_group_id}');
    expect(request.pathParams.get('conversation_group_id')?.value).toEqual('test-value');
  });

  it('setConversationGroup builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.setConversationGroup('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PUT');
    expect(request.path).toBe(
      '/v1/convai/realtime/conversations/{conversation_id}/conversation-group',
    );
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });

  it('clearConversationGroup builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.clearConversationGroup('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/convai/realtime/conversations/{conversation_id}/conversation-group',
    );
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });

  it('createClientSecret builds the expected request', async () => {
    const service = new RealtimeClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createClientSecret({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/realtime/client_secrets');
  });
});

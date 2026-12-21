import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ConversationsClient } from '../../../../../../../../src/api/resources/reception/resources/conversations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ConversationsClient', () => {
  it('list builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      xiWorkspaceId: 'test-value',
      agentId: 'test-value',
      cursor: 'test-value',
      pageSize: 1,
      callStartAfterUnix: 1,
      callStartBeforeUnix: 1,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/conversations');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('call_start_after_unix')?.value).toEqual(1);
    expect(request.queryParams.get('call_start_before_unix')?.value).toEqual(1);
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/conversations/{conversation_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('getRecording builds the expected request', async () => {
    const service = new ConversationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getRecording('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/conversations/{conversation_id}/recording');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});

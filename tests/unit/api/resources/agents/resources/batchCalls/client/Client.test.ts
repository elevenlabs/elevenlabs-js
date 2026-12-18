import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { BatchCallsClient } from '../../../../../../../../src/api/resources/agents/resources/batchCalls/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('BatchCallsClient', () => {
  it('create builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/batch-calling/submit');
  });

  it('list builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ limit: 1, lastDoc: 'test-value', agentId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/batch-calling/workspace');
    expect(request.queryParams.get('limit')?.value).toEqual(1);
    expect(request.queryParams.get('last_doc')?.value).toEqual('test-value');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/batch-calling/{batch_id}');
    expect(request.pathParams.get('batch_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/batch-calling/{batch_id}');
    expect(request.pathParams.get('batch_id')?.value).toEqual('test-value');
  });

  it('cancel builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.cancel('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/batch-calling/{batch_id}/cancel');
    expect(request.pathParams.get('batch_id')?.value).toEqual('test-value');
  });

  it('retry builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.retry('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/batch-calling/{batch_id}/retry');
    expect(request.pathParams.get('batch_id')?.value).toEqual('test-value');
  });

  it('export builds the expected request', async () => {
    const service = new BatchCallsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.export('test-value', { limit: 1 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/batch-calling/{batch_id}/export');
    expect(request.pathParams.get('batch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('limit')?.value).toEqual(1);
  });
});

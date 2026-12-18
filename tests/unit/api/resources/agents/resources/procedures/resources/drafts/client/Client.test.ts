import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DraftsClient } from '../../../../../../../../../../src/api/resources/agents/resources/procedures/resources/drafts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('DraftsClient', () => {
  it('get builds the expected request', async () => {
    const service = new DraftsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('procedure_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new DraftsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', 'test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('procedure_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new DraftsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('procedure_id')?.value).toEqual('test-value');
  });
});

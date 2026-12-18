import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TransferRulesClient } from '../../../../../../../../../../src/api/resources/reception/resources/receptionists/resources/transferRules/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('TransferRulesClient', () => {
  it('create builds the expected request', async () => {
    const service = new TransferRulesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', { ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/customer-facing-agents/{agent_id}/transfer-rules');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new TransferRulesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', 'test-value', {
      ...({} as any),
      xiWorkspaceId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PUT');
    expect(request.path).toBe(
      '/v1/reception/customer-facing-agents/{agent_id}/transfer-rules/{rule_id}',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('rule_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new TransferRulesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/reception/customer-facing-agents/{agent_id}/transfer-rules/{rule_id}',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('rule_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});

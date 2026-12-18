import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ProceduresClient } from '../../../../../../../../src/api/resources/agents/resources/procedures/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ProceduresClient', () => {
  it('list builds the expected request', async () => {
    const service = new ProceduresClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', 'test-value', { agentVersionId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('agent_version_id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new ProceduresClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
  });

  it('compile builds the expected request', async () => {
    const service = new ProceduresClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.compile('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/compile',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new ProceduresClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value', 'test-value', {
      versionId: 'test-value',
      agentVersionId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('procedure_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('agent_version_id')?.value).toEqual('test-value');
  });

  it('remove builds the expected request', async () => {
    const service = new ProceduresClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.remove('test-value', 'test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('procedure_id')?.value).toEqual('test-value');
  });

  it('updateVisibility builds the expected request', async () => {
    const service = new ProceduresClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateVisibility('test-value', 'test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/visibility',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('procedure_id')?.value).toEqual('test-value');
  });
});

import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { KnowledgeSourcesClient } from '../../../../../../../../src/api/resources/reception/resources/knowledgeSources/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('KnowledgeSourcesClient', () => {
  it('list builds the expected request', async () => {
    const service = new KnowledgeSourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/knowledge-sources');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('upload builds the expected request', async () => {
    const service = new KnowledgeSourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.upload({ ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/knowledge-sources');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new KnowledgeSourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/knowledge-sources/{source_id}');
    expect(request.pathParams.get('source_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new KnowledgeSourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/reception/knowledge-sources/{source_id}');
    expect(request.pathParams.get('source_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('addUrl builds the expected request', async () => {
    const service = new KnowledgeSourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.addUrl({ ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/knowledge-sources/urls');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});

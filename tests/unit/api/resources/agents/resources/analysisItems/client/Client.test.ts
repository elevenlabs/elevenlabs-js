import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AnalysisItemsClient } from '../../../../../../../../src/api/resources/agents/resources/analysisItems/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('AnalysisItemsClient', () => {
  it('list builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      search: 'test-value',
      pageSize: 1,
      kind: 'evaluation',
      analysisItemIds: [],
      createdByUserId: 'test-value',
      sortDirection: 'asc',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/analysis-items');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('kind')?.value).toEqual('evaluation');
    expect(request.queryParams.get('analysis_item_ids')?.value).toEqual([]);
    expect(request.queryParams.get('created_by_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/analysis-items');
  });

  it('updateAttachments builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateAttachments('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}/attachments');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { force: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('force')?.value).toEqual(true);
  });

  it('listVersions builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listVersions('test-value', { pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}/versions');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('copy builds the expected request', async () => {
    const service = new AnalysisItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.copy('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}/copy');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
  });
});

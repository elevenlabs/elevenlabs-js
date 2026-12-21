import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { KnowledgeBaseClient } from '../../../../../../../../src/api/resources/agents/resources/knowledgeBase/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('KnowledgeBaseClient', () => {
  it('size builds the expected request', async () => {
    const service = new KnowledgeBaseClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.size('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agent/{agent_id}/knowledge-base/size');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('list builds the expected request', async () => {
    const service = new KnowledgeBaseClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      pageSize: 1,
      search: 'test-value',
      showOnlyOwnedDocuments: true,
      createdByUserId: 'test-value',
      types: [],
      parentFolderId: 'test-value',
      ancestorFolderId: 'test-value',
      foldersFirst: true,
      sortDirection: 'asc',
      sortBy: 'name',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('show_only_owned_documents')?.value).toEqual(true);
    expect(request.queryParams.get('created_by_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('types')?.value).toEqual([]);
    expect(request.queryParams.get('parent_folder_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('ancestor_folder_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('folders_first')?.value).toEqual(true);
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('sort_by')?.value).toEqual('name');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('getOrCreateRagIndexes builds the expected request', async () => {
    const service = new KnowledgeBaseClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getOrCreateRagIndexes({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/knowledge-base/rag-index');
  });

  it('search builds the expected request', async () => {
    const service = new KnowledgeBaseClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.search({ query: 'test-value', pageSize: 1, types: [], cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/search');
    expect(request.queryParams.get('query')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('types')?.value).toEqual([]);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});

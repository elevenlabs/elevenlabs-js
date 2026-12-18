import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { CrawlJobsClient } from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('CrawlJobsClient', () => {
  it('list builds the expected request', async () => {
    const service = new CrawlJobsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ includeJobIds: [], pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/crawl');
    expect(request.queryParams.get('include_job_ids')?.value).toEqual([]);
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new CrawlJobsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/knowledge-base/crawl');
  });

  it('get builds the expected request', async () => {
    const service = new CrawlJobsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/crawl/{crawl_job_id}');
    expect(request.pathParams.get('crawl_job_id')?.value).toEqual('test-value');
  });

  it('cancel builds the expected request', async () => {
    const service = new CrawlJobsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.cancel('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/knowledge-base/crawl/{crawl_job_id}/cancel');
    expect(request.pathParams.get('crawl_job_id')?.value).toEqual('test-value');
  });
});

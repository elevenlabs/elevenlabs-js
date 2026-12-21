import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AttentionClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/attention/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('AttentionClient', () => {
  it('list builds the expected request', async () => {
    const service = new AttentionClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      campaignId: 'test-value',
      includeResolved: true,
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/attention');
    expect(request.queryParams.get('campaign_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_resolved')?.value).toEqual(true);
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('retry builds the expected request', async () => {
    const service = new AttentionClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.retry('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/attention/{attention_id}/retry');
    expect(request.pathParams.get('attention_id')?.value).toEqual('test-value');
  });

  it('resolve builds the expected request', async () => {
    const service = new AttentionClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.resolve('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/attention/{attention_id}/resolve');
    expect(request.pathParams.get('attention_id')?.value).toEqual('test-value');
  });
});

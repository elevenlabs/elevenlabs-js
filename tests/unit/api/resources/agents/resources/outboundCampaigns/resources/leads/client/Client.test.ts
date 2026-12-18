import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { LeadsClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('LeadsClient', () => {
  it('list builds the expected request', async () => {
    const service = new LeadsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', {
      pageSize: 1,
      search: 'test-value',
      status: 'in_progress',
      disposition: [],
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('status')?.value).toEqual('in_progress');
    expect(request.queryParams.get('disposition')?.value).toEqual([]);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new LeadsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new LeadsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe(
      '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads/{lead_id}',
    );
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('lead_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new LeadsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads/{lead_id}',
    );
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('lead_id')?.value).toEqual('test-value');
  });
});

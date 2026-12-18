import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { OutboundCampaignsClient } from '../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('OutboundCampaignsClient', () => {
  it('list builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      pageSize: 1,
      status: [],
      agentId: 'test-value',
      channel: 'phone',
      mode: 'voice',
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('status')?.value).toEqual([]);
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('channel')?.value).toEqual('phone');
    expect(request.queryParams.get('mode')?.value).toEqual('voice');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('pauseAll builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.pauseAll();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/pause-all');
  });

  it('stopAll builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stopAll();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/stop-all');
  });

  it('create builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/submit');
  });

  it('get builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });

  it('getProgress builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getProgress('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/progress');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });

  it('getFollowUpRequests builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getFollowUpRequests('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe(
      '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/follow-up-requests',
    );
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });

  it('pause builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.pause('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/pause');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });

  it('resume builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.resume('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/resume');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });

  it('stop builds the expected request', async () => {
    const service = new OutboundCampaignsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stop('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/outbound-campaigns/campaigns/{campaign_id}/stop');
    expect(request.pathParams.get('campaign_id')?.value).toEqual('test-value');
  });
});

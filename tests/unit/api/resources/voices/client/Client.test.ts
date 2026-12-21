import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { VoicesClient } from '../../../../../../src/api/resources/voices/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('VoicesClient', () => {
  it('get builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { withSettings: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/voices/{voice_id}');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('with_settings')?.value).toEqual(true);
  });

  it('delete builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/voices/{voice_id}');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/{voice_id}/edit');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });

  it('search builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.search({
      nextPageToken: 'test-value',
      pageSize: 1,
      search: 'test-value',
      sort: 'test-value',
      sortDirection: 'test-value',
      voiceType: 'test-value',
      category: 'test-value',
      fineTuningState: 'test-value',
      collectionId: 'test-value',
      gender: 'test-value',
      age: 'test-value',
      language: [],
      accent: 'test-value',
      useCases: [],
      minNoticePeriodDays: 1,
      includeCustomRates: true,
      includeLiveModerated: true,
      highQuality: true,
      includeTotalCount: true,
      voiceIds: [],
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v2/voices');
    expect(request.queryParams.get('next_page_token')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('sort')?.value).toEqual('test-value');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('test-value');
    expect(request.queryParams.get('voice_type')?.value).toEqual('test-value');
    expect(request.queryParams.get('category')?.value).toEqual('test-value');
    expect(request.queryParams.get('fine_tuning_state')?.value).toEqual('test-value');
    expect(request.queryParams.get('collection_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('gender')?.value).toEqual('test-value');
    expect(request.queryParams.get('age')?.value).toEqual('test-value');
    expect(request.queryParams.get('language')?.value).toEqual([]);
    expect(request.queryParams.get('accent')?.value).toEqual('test-value');
    expect(request.queryParams.get('use_cases')?.value).toEqual([]);
    expect(request.queryParams.get('min_notice_period_days')?.value).toEqual(1);
    expect(request.queryParams.get('include_custom_rates')?.value).toEqual(true);
    expect(request.queryParams.get('include_live_moderated')?.value).toEqual(true);
    expect(request.queryParams.get('high_quality')?.value).toEqual(true);
    expect(request.queryParams.get('include_total_count')?.value).toEqual(true);
    expect(request.queryParams.get('voice_ids')?.value).toEqual([]);
  });

  it('replicateToIsolatedEnvironment builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.replicateToIsolatedEnvironment('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/{voice_id}/replicate-to-isolated-environment');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });

  it('share builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.share('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/add/{public_user_id}/{voice_id}');
    expect(request.pathParams.get('public_user_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });

  it('findSimilarVoices builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.findSimilarVoices({
      ...({} as any),
      category: 'professional',
      gender: 'test-value',
      age: 'test-value',
      useCases: [],
      minNoticePeriodDays: 1,
      includeCustomRates: true,
      includeLiveModerated: true,
      ownerId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/similar-voices');
    expect(request.queryParams.get('category')?.value).toEqual('professional');
    expect(request.queryParams.get('gender')?.value).toEqual('test-value');
    expect(request.queryParams.get('age')?.value).toEqual('test-value');
    expect(request.queryParams.get('use_cases')?.value).toEqual([]);
    expect(request.queryParams.get('min_notice_period_days')?.value).toEqual(1);
    expect(request.queryParams.get('include_custom_rates')?.value).toEqual(true);
    expect(request.queryParams.get('include_live_moderated')?.value).toEqual(true);
    expect(request.queryParams.get('owner_id')?.value).toEqual('test-value');
  });

  it('getShared builds the expected request', async () => {
    const service = new VoicesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getShared({
      pageSize: 1,
      category: 'professional',
      gender: 'test-value',
      age: 'test-value',
      accent: 'test-value',
      language: 'test-value',
      locale: 'test-value',
      search: 'test-value',
      useCases: [],
      descriptives: [],
      featured: true,
      minNoticePeriodDays: 1,
      includeCustomRates: true,
      includeLiveModerated: true,
      readerAppEnabled: true,
      ownerId: 'test-value',
      sort: 'created_date',
      page: 1,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/shared-voices');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('category')?.value).toEqual('professional');
    expect(request.queryParams.get('gender')?.value).toEqual('test-value');
    expect(request.queryParams.get('age')?.value).toEqual('test-value');
    expect(request.queryParams.get('accent')?.value).toEqual('test-value');
    expect(request.queryParams.get('language')?.value).toEqual('test-value');
    expect(request.queryParams.get('locale')?.value).toEqual('test-value');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('use_cases')?.value).toEqual([]);
    expect(request.queryParams.get('descriptives')?.value).toEqual([]);
    expect(request.queryParams.get('featured')?.value).toEqual(true);
    expect(request.queryParams.get('min_notice_period_days')?.value).toEqual(1);
    expect(request.queryParams.get('include_custom_rates')?.value).toEqual(true);
    expect(request.queryParams.get('include_live_moderated')?.value).toEqual(true);
    expect(request.queryParams.get('reader_app_enabled')?.value).toEqual(true);
    expect(request.queryParams.get('owner_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('sort')?.value).toEqual('created_date');
    expect(request.queryParams.get('page')?.value).toEqual(1);
  });
});

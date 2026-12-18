import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TemplatesClient } from '../../../../../../../../src/api/resources/flows/resources/templates/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('TemplatesClient', () => {
  it('list builds the expected request', async () => {
    const service = new TemplatesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
      pageSize: 1,
      versionsPerTemplate: 1,
      search: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/flows/templates');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('versions_per_template')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new TemplatesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { versionsPerTemplate: 1 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/flows/templates/{template_id}');
    expect(request.pathParams.get('template_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('versions_per_template')?.value).toEqual(1);
  });
});

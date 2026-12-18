import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TranscriptClient } from '../../../../../../../../../../../../src/api/resources/dubbing/resources/project/resources/language/resources/transcript/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';

describe('TranscriptClient', () => {
  it('get builds the expected request', async () => {
    const service = new TranscriptClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/dubbing/project/{project_id}/language/{language_id}/transcript');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('language_id')?.value).toEqual('test-value');
  });

  it('updateSegment builds the expected request', async () => {
    const service = new TranscriptClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateSegment('test-value', 'test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe(
      '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/segment/{segment_id}',
    );
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('language_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('segment_id')?.value).toEqual('test-value');
  });

  it('updateSegments builds the expected request', async () => {
    const service = new TranscriptClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateSegments('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe(
      '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/segments',
    );
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('language_id')?.value).toEqual('test-value');
  });

  it('regenerate builds the expected request', async () => {
    const service = new TranscriptClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.regenerate('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/regenerate',
    );
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('language_id')?.value).toEqual('test-value');
  });
});

import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ProjectsClient } from '../../../../../../../../src/api/resources/studio/resources/projects/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ProjectsClient', () => {
  it('list builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/studio/projects');
  });

  it('create builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/studio/projects');
  });

  it('get builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { shareId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/studio/projects/{project_id}');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('share_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/studio/projects/{project_id}');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/studio/projects/{project_id}');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
  });

  it('convert builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convert('test-value', { regenerateOutdated: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/studio/projects/{project_id}/convert');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('regenerate_outdated')?.value).toEqual(true);
  });

  it('getMutedTracks builds the expected request', async () => {
    const service = new ProjectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getMutedTracks('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/studio/projects/{project_id}/muted-tracks');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
  });
});

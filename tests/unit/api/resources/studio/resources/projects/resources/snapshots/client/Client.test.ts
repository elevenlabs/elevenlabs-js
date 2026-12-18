import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SnapshotsClient } from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/snapshots/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('SnapshotsClient', () => {
  it('list builds the expected request', async () => {
    const service = new SnapshotsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/studio/projects/{project_id}/snapshots');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new SnapshotsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}');
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('project_snapshot_id')?.value).toEqual('test-value');
  });

  it('stream builds the expected request', async () => {
    const service = new SnapshotsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stream('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}/stream',
    );
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('project_snapshot_id')?.value).toEqual('test-value');
  });

  it('streamArchive builds the expected request', async () => {
    const service = new SnapshotsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.streamArchive('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}/archive',
    );
    expect(request.pathParams.get('project_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('project_snapshot_id')?.value).toEqual('test-value');
  });
});

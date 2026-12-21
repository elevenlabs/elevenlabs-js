import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AuditLogsClient } from '../../../../../../../../src/api/resources/workspace/resources/auditLogs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('AuditLogsClient', () => {
  it('list builds the expected request', async () => {
    const service = new AuditLogsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      limit: 1,
      cursor: 'test-value',
      timeFromUnixMs: 1,
      timeToUnixMs: 1,
      actorUid: 'test-value',
      className: 'Account Change',
      activityName: 'Account Security Change',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/workspace/audit-logs');
    expect(request.queryParams.get('limit')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('time_from_unix_ms')?.value).toEqual(1);
    expect(request.queryParams.get('time_to_unix_ms')?.value).toEqual(1);
    expect(request.queryParams.get('actor_uid')?.value).toEqual('test-value');
    expect(request.queryParams.get('class_name')?.value).toEqual('Account Change');
    expect(request.queryParams.get('activity_name')?.value).toEqual('Account Security Change');
  });
});

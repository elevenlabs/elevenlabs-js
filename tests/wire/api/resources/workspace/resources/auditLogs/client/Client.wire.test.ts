import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { AuditLogsClient } from '../../../../../../../../src/api/resources/workspace/resources/auditLogs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AuditLogsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            entries: [
              {
                metadata: { key: {} },
                time: 1,
                activity_id: 0,
                activity_name: 'test-value',
                category_name: 'test-value',
                category_uid: 1,
                class_name: 'test-value',
                class_uid: 1,
                severity_id: 0,
                status_id: 0,
                actor: {
                  user: {
                    name: 'test-value',
                    uid: 'test-value',
                    type: 'test-value',
                    email_addr: 'test-value',
                    full_name: 'test-value',
                    domain: 'test-value',
                  },
                  app_name: 'test-value',
                  app_uid: 'test-value',
                  session: { key: {} },
                },
                device: { ip: 'test-value', hostname: 'test-value', type_id: 1 },
                http_request: {
                  http_method: 'test-value',
                  url: {
                    url_string: 'test-value',
                    scheme: 'test-value',
                    hostname: 'test-value',
                    port: 1,
                    path: 'test-value',
                    query_string: 'test-value',
                  },
                  user_agent: 'test-value',
                  x_forwarded_for: ['test-value'],
                },
                message: 'test-value',
                unmapped: { key: {} },
                id: 'test-value',
                time_dt: 'test-value',
                type_uid: 1,
                type_name: 'test-value',
              },
            ],
            has_more: true,
            next_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AuditLogsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      limit: 1,
      cursor: 'test-value',
      timeFromUnixMs: 1,
      timeToUnixMs: 1,
      actorUid: 'test-value',
      className: 'Account Change',
      activityName: 'Account Security Change',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('limit')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('time_from_unix_ms')).toBe('1');
    expect(parsedUrl.searchParams.get('time_to_unix_ms')).toBe('1');
    expect(parsedUrl.searchParams.get('actor_uid')).toBe('test-value');
    expect(parsedUrl.searchParams.get('class_name')).toBe('Account Change');
    expect(parsedUrl.searchParams.get('activity_name')).toBe('Account Security Change');
    expect(result).toEqual({
      entries: [
        {
          metadata: { key: {} },
          time: 1,
          activityId: 0,
          activityName: 'test-value',
          categoryName: 'test-value',
          categoryUid: 1,
          className: 'test-value',
          classUid: 1,
          severityId: 0,
          statusId: 0,
          actor: {
            user: {
              name: 'test-value',
              uid: 'test-value',
              type: 'test-value',
              emailAddr: 'test-value',
              fullName: 'test-value',
              domain: 'test-value',
            },
            appName: 'test-value',
            appUid: 'test-value',
            session: { key: {} },
          },
          device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
          httpRequest: {
            httpMethod: 'test-value',
            url: {
              urlString: 'test-value',
              scheme: 'test-value',
              hostname: 'test-value',
              port: 1,
              path: 'test-value',
              queryString: 'test-value',
            },
            userAgent: 'test-value',
            xForwardedFor: ['test-value'],
          },
          message: 'test-value',
          unmapped: { key: {} },
          id: 'test-value',
          timeDt: 'test-value',
          typeUid: 1,
          typeName: 'test-value',
        },
      ],
      hasMore: true,
      nextCursor: 'test-value',
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AuditLogsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        limit: 1,
        cursor: 'test-value',
        timeFromUnixMs: 1,
        timeToUnixMs: 1,
        actorUid: 'test-value',
        className: 'Account Change',
        activityName: 'Account Security Change',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        limit: 1,
        cursor: 'test-value',
        timeFromUnixMs: 1,
        timeToUnixMs: 1,
        actorUid: 'test-value',
        className: 'Account Change',
        activityName: 'Account Security Change',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

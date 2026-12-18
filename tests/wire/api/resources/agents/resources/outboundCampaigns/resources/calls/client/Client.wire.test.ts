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
import { CallsClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/calls/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('CallsClient (wire)', () => {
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
            calls: [
              {
                intent_id: 'test-value',
                lead_id: 'test-value',
                intent_type: 'initial',
                cold_attempt: 1,
                status: 'queued',
                phone_number: 'test-value',
                scheduled_time_unix: 1,
                conversation_id: 'test-value',
                outcome: 'pending',
                call_result: 'answered',
                outcome_at_unix: 1,
                decision_disposition: 'completed',
                collected_dynamic_variables: { key: {} },
                delivery: {
                  status: 'pending',
                  stage: 'queued',
                  sent_at_unix: 1,
                  delivered_at_unix: 1,
                  read_at_unix: 1,
                  replied_at_unix: 1,
                  failed_at_unix: 1,
                  error_message: 'test-value',
                },
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new CallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      pageSize: 1,
      leadId: 'test-value',
      status: 'queued',
      callResult: [],
      stage: 'queued',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('lead_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('status')).toBe('queued');
    // 'call_result' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('call_result')).toBe(false);
    expect(parsedUrl.searchParams.get('stage')).toBe('queued');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      calls: [
        {
          intentId: 'test-value',
          leadId: 'test-value',
          intentType: 'initial',
          coldAttempt: 1,
          status: 'queued',
          phoneNumber: 'test-value',
          scheduledTimeUnix: 1,
          conversationId: 'test-value',
          outcome: 'pending',
          callResult: 'answered',
          outcomeAtUnix: 1,
          decisionDisposition: 'completed',
          collectedDynamicVariables: { key: {} },
          delivery: {
            status: 'pending',
            stage: 'queued',
            sentAtUnix: 1,
            deliveredAtUnix: 1,
            readAtUnix: 1,
            repliedAtUnix: 1,
            failedAtUnix: 1,
            errorMessage: 'test-value',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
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

    const service = new CallsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', {
        pageSize: 1,
        leadId: 'test-value',
        status: 'queued',
        callResult: [],
        stage: 'queued',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', {
        pageSize: 1,
        leadId: 'test-value',
        status: 'queued',
        callResult: [],
        stage: 'queued',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

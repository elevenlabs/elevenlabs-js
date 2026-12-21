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
import { OutboundCampaignsClient } from '../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('OutboundCampaignsClient (wire)', () => {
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
            campaigns: [
              {
                campaign_id: 'test-value',
                call_name: 'test-value',
                agent_id: 'test-value',
                channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
                status: 'draft',
                policy: {
                  timezone: 'test-value',
                  retry: {
                    retry_delay_seconds: 1,
                    max_short_retries: 0,
                    max_total_calls: 1,
                    max_callbacks: 0,
                    max_redirects: 0,
                    rotate_step_seconds: 1,
                    max_consecutive_failures_per_number: 1,
                  },
                  calling_periods: [
                    { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
                  ],
                  data_collection: {
                    callback_time: 'test-value',
                    redirect_phone_number: 'test-value',
                    stop: 'test-value',
                    mappings: { key: 'test-value' },
                  },
                  followup_context: {
                    call_type: true,
                    previous_conversation_id: true,
                    previous_summary: true,
                    previous_transcript: true,
                  },
                },
                variant: 'simple',
                source: 'ui',
                created_at_unix: 1,
                scheduled_time_unix: 1,
                updated_at_unix: 1,
                branch_id: 'test-value',
                environment: 'test-value',
                target_concurrency_limit: 1,
                channel: 'phone',
                mode: 'voice',
                counts: { leads: 1, terminal_leads: 1, open_attention: 1 },
                agent_name: 'test-value',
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 1,
      status: [],
      agentId: 'test-value',
      channel: 'phone',
      mode: 'voice',
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    // 'status' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('status')).toBe(false);
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('channel')).toBe('phone');
    expect(parsedUrl.searchParams.get('mode')).toBe('voice');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      campaigns: [
        {
          campaignId: 'test-value',
          callName: 'test-value',
          agentId: 'test-value',
          channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
          status: 'draft',
          policy: {
            timezone: 'test-value',
            retry: {
              retryDelaySeconds: 1,
              maxShortRetries: 0,
              maxTotalCalls: 1,
              maxCallbacks: 0,
              maxRedirects: 0,
              rotateStepSeconds: 1,
              maxConsecutiveFailuresPerNumber: 1,
            },
            callingPeriods: [
              { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
            ],
            dataCollection: {
              callbackTime: 'test-value',
              redirectPhoneNumber: 'test-value',
              stop: 'test-value',
              mappings: { key: 'test-value' },
            },
            followupContext: {
              callType: true,
              previousConversationId: true,
              previousSummary: true,
              previousTranscript: true,
            },
          },
          variant: 'simple',
          source: 'ui',
          createdAtUnix: 1,
          scheduledTimeUnix: 1,
          updatedAtUnix: 1,
          branchId: 'test-value',
          environment: 'test-value',
          targetConcurrencyLimit: 1,
          channel: 'phone',
          mode: 'voice',
          counts: { leads: 1, terminalLeads: 1, openAttention: 1 },
          agentName: 'test-value',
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 1,
        status: [],
        agentId: 'test-value',
        channel: 'phone',
        mode: 'voice',
        search: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 1,
        status: [],
        agentId: 'test-value',
        channel: 'phone',
        mode: 'voice',
        search: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('pauseAll sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ paused_campaign_ids: ['test-value'] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.pauseAll();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(result).toEqual({ pausedCampaignIds: ['test-value'] });
  });

  it('pauseAll decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.pauseAll()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.pauseAll()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('stopAll sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            stopped_campaign_ids: ['test-value'],
            stopping_campaign_ids: ['test-value'],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.stopAll();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(result).toEqual({
      stoppedCampaignIds: ['test-value'],
      stoppingCampaignIds: ['test-value'],
    });
  });

  it('stopAll decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.stopAll()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.stopAll()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign: {
              campaign_id: 'test-value',
              call_name: 'test-value',
              agent_id: 'test-value',
              channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
              status: 'draft',
              policy: {
                timezone: 'test-value',
                retry: {
                  retry_delay_seconds: 1,
                  max_short_retries: 0,
                  max_total_calls: 1,
                  max_callbacks: 0,
                  max_redirects: 0,
                  rotate_step_seconds: 1,
                  max_consecutive_failures_per_number: 1,
                },
                calling_periods: [
                  { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
                ],
                data_collection: {
                  callback_time: 'test-value',
                  redirect_phone_number: 'test-value',
                  stop: 'test-value',
                  mappings: { key: 'test-value' },
                },
                followup_context: {
                  call_type: true,
                  previous_conversation_id: true,
                  previous_summary: true,
                  previous_transcript: true,
                },
              },
              variant: 'simple',
              source: 'ui',
              created_at_unix: 1,
              scheduled_time_unix: 1,
              updated_at_unix: 1,
              branch_id: 'test-value',
              environment: 'test-value',
              target_concurrency_limit: 1,
              channel: 'phone',
              mode: 'voice',
              counts: { leads: 1, terminal_leads: 1, open_attention: 1 },
              agent_name: 'test-value',
            },
            created: true,
            within_calling_window: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      call_name: 'test-value',
      agent_id: 'test-value',
      recipients: [
        {
          phone_number: 'test-value',
          phone_numbers: ['test-value'],
          whatsapp_user_id: 'test-value',
          id: 'test-value',
          timezone_override: 'test-value',
          conversation_initiation_client_data: {
            custom_llm_extra_body: { key: {} },
            user_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            starting_workflow_node_id: 'test-value',
            procedure_ids: ['test-value'],
            start_procedure_ids: ['test-value'],
            dynamic_variables: { key: {} },
          },
        },
      ],
      scheduled_time_unix: 0,
      timezone: 'test-value',
      branch_id: 'test-value',
      environment: 'test-value',
      target_concurrency_limit: 1,
      idempotency_key: 'test-value',
      policy: {
        timezone: 'test-value',
        retry: {
          retry_delay_seconds: 1,
          max_short_retries: 0,
          max_total_calls: 1,
          max_callbacks: 0,
          max_redirects: 0,
          rotate_step_seconds: 1,
          max_consecutive_failures_per_number: 1,
        },
        calling_periods: [
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        date_overrides: [{ start_date: 'test-value', end_date: 'test-value', name: 'test-value' }],
        data_collection: {
          callback_time: 'test-value',
          redirect_phone_number: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followup_context: {
          call_type: true,
          previous_conversation_id: true,
          previous_summary: true,
          previous_transcript: true,
        },
      },
      variant: 'simple',
      channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
    });
    expect(result).toEqual({
      campaign: {
        campaignId: 'test-value',
        callName: 'test-value',
        agentId: 'test-value',
        channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
        status: 'draft',
        policy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
        variant: 'simple',
        source: 'ui',
        createdAtUnix: 1,
        scheduledTimeUnix: 1,
        updatedAtUnix: 1,
        branchId: 'test-value',
        environment: 'test-value',
        targetConcurrencyLimit: 1,
        channel: 'phone',
        mode: 'voice',
        counts: { leads: 1, terminalLeads: 1, openAttention: 1 },
        agentName: 'test-value',
      },
      created: true,
      withinCallingWindow: true,
    });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        callName: 'test-value',
        agentId: 'test-value',
        recipients: [
          {
            phoneNumber: 'test-value',
            phoneNumbers: ['test-value'],
            whatsappUserId: 'test-value',
            id: 'test-value',
            timezoneOverride: 'test-value',
            conversationInitiationClientData: {
              customLlmExtraBody: { key: {} },
              userId: 'test-value',
              branchId: 'test-value',
              environment: 'test-value',
              startingWorkflowNodeId: 'test-value',
              procedureIds: ['test-value'],
              startProcedureIds: ['test-value'],
              dynamicVariables: { key: {} },
            },
          },
        ],
        scheduledTimeUnix: 0,
        timezone: 'test-value',
        branchId: 'test-value',
        environment: 'test-value',
        targetConcurrencyLimit: 1,
        idempotencyKey: 'test-value',
        policy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
        variant: 'simple',
        channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        callName: 'test-value',
        agentId: 'test-value',
        recipients: [
          {
            phoneNumber: 'test-value',
            phoneNumbers: ['test-value'],
            whatsappUserId: 'test-value',
            id: 'test-value',
            timezoneOverride: 'test-value',
            conversationInitiationClientData: {
              customLlmExtraBody: { key: {} },
              userId: 'test-value',
              branchId: 'test-value',
              environment: 'test-value',
              startingWorkflowNodeId: 'test-value',
              procedureIds: ['test-value'],
              startProcedureIds: ['test-value'],
              dynamicVariables: { key: {} },
            },
          },
        ],
        scheduledTimeUnix: 0,
        timezone: 'test-value',
        branchId: 'test-value',
        environment: 'test-value',
        targetConcurrencyLimit: 1,
        idempotencyKey: 'test-value',
        policy: {
          timezone: 'test-value',
          retry: {
            retryDelaySeconds: 1,
            maxShortRetries: 0,
            maxTotalCalls: 1,
            maxCallbacks: 0,
            maxRedirects: 0,
            rotateStepSeconds: 1,
            maxConsecutiveFailuresPerNumber: 1,
          },
          callingPeriods: [
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
          ],
          dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
          dataCollection: {
            callbackTime: 'test-value',
            redirectPhoneNumber: 'test-value',
            stop: 'test-value',
            mappings: { key: 'test-value' },
          },
          followupContext: {
            callType: true,
            previousConversationId: true,
            previousSummary: true,
            previousTranscript: true,
          },
        },
        variant: 'simple',
        channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign_id: 'test-value',
            call_name: 'test-value',
            agent_id: 'test-value',
            channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
            status: 'draft',
            policy: {
              timezone: 'test-value',
              retry: {
                retry_delay_seconds: 1,
                max_short_retries: 0,
                max_total_calls: 1,
                max_callbacks: 0,
                max_redirects: 0,
                rotate_step_seconds: 1,
                max_consecutive_failures_per_number: 1,
              },
              calling_periods: [
                { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
              ],
              date_overrides: [
                { start_date: 'test-value', end_date: 'test-value', name: 'test-value' },
              ],
              data_collection: {
                callback_time: 'test-value',
                redirect_phone_number: 'test-value',
                stop: 'test-value',
                mappings: { key: 'test-value' },
              },
              followup_context: {
                call_type: true,
                previous_conversation_id: true,
                previous_summary: true,
                previous_transcript: true,
              },
            },
            variant: 'simple',
            source: 'ui',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            updated_at_unix: 1,
            branch_id: 'test-value',
            environment: 'test-value',
            target_concurrency_limit: 1,
            channel: 'phone',
            mode: 'voice',
            counts: {
              leads: 1,
              terminal_leads: 1,
              open_attention: 1,
              delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
            },
            agent_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      campaignId: 'test-value',
      callName: 'test-value',
      agentId: 'test-value',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      status: 'draft',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      source: 'ui',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      updatedAtUnix: 1,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      channel: 'phone',
      mode: 'voice',
      counts: {
        leads: 1,
        terminalLeads: 1,
        openAttention: 1,
        delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
      },
      agentName: 'test-value',
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getProgress sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            leads: {
              total: 1,
              uncalled: 1,
              leads_needing_attention: 1,
              active: 1,
              finished: 1,
              finished_by_disposition: { key: 1 },
            },
            conversations: {
              scheduled: 1,
              scheduled_by_type: { key: 1 },
              awaiting_permission: 1,
              in_progress: 1,
              awaiting_analysis: 1,
            },
            next_call_time_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getProgress('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      leads: {
        total: 1,
        uncalled: 1,
        leadsNeedingAttention: 1,
        active: 1,
        finished: 1,
        finishedByDisposition: { key: 1 },
      },
      conversations: {
        scheduled: 1,
        scheduledByType: { key: 1 },
        awaitingPermission: 1,
        inProgress: 1,
        awaitingAnalysis: 1,
      },
      nextCallTimeUnix: 1,
    });
  });

  it('getProgress decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getProgress('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getProgress('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getFollowUpRequests sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            callbacks: { requested: 1, requested_by_disposition: { key: 1 }, distinct_leads: 1 },
            redirects: { requested: 1, requested_by_disposition: { key: 1 }, distinct_leads: 1 },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getFollowUpRequests('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      callbacks: { requested: 1, requestedByDisposition: { key: 1 }, distinctLeads: 1 },
      redirects: { requested: 1, requestedByDisposition: { key: 1 }, distinctLeads: 1 },
    });
  });

  it('getFollowUpRequests decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getFollowUpRequests('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getFollowUpRequests('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('pause sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign_id: 'test-value',
            call_name: 'test-value',
            agent_id: 'test-value',
            channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
            status: 'draft',
            policy: {
              timezone: 'test-value',
              retry: {
                retry_delay_seconds: 1,
                max_short_retries: 0,
                max_total_calls: 1,
                max_callbacks: 0,
                max_redirects: 0,
                rotate_step_seconds: 1,
                max_consecutive_failures_per_number: 1,
              },
              calling_periods: [
                { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
              ],
              date_overrides: [
                { start_date: 'test-value', end_date: 'test-value', name: 'test-value' },
              ],
              data_collection: {
                callback_time: 'test-value',
                redirect_phone_number: 'test-value',
                stop: 'test-value',
                mappings: { key: 'test-value' },
              },
              followup_context: {
                call_type: true,
                previous_conversation_id: true,
                previous_summary: true,
                previous_transcript: true,
              },
            },
            variant: 'simple',
            source: 'ui',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            updated_at_unix: 1,
            branch_id: 'test-value',
            environment: 'test-value',
            target_concurrency_limit: 1,
            channel: 'phone',
            mode: 'voice',
            counts: {
              leads: 1,
              terminal_leads: 1,
              open_attention: 1,
              delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
            },
            agent_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.pause('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      campaignId: 'test-value',
      callName: 'test-value',
      agentId: 'test-value',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      status: 'draft',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      source: 'ui',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      updatedAtUnix: 1,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      channel: 'phone',
      mode: 'voice',
      counts: {
        leads: 1,
        terminalLeads: 1,
        openAttention: 1,
        delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
      },
      agentName: 'test-value',
    });
  });

  it('pause decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.pause('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.pause('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('resume sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign_id: 'test-value',
            call_name: 'test-value',
            agent_id: 'test-value',
            channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
            status: 'draft',
            policy: {
              timezone: 'test-value',
              retry: {
                retry_delay_seconds: 1,
                max_short_retries: 0,
                max_total_calls: 1,
                max_callbacks: 0,
                max_redirects: 0,
                rotate_step_seconds: 1,
                max_consecutive_failures_per_number: 1,
              },
              calling_periods: [
                { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
              ],
              date_overrides: [
                { start_date: 'test-value', end_date: 'test-value', name: 'test-value' },
              ],
              data_collection: {
                callback_time: 'test-value',
                redirect_phone_number: 'test-value',
                stop: 'test-value',
                mappings: { key: 'test-value' },
              },
              followup_context: {
                call_type: true,
                previous_conversation_id: true,
                previous_summary: true,
                previous_transcript: true,
              },
            },
            variant: 'simple',
            source: 'ui',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            updated_at_unix: 1,
            branch_id: 'test-value',
            environment: 'test-value',
            target_concurrency_limit: 1,
            channel: 'phone',
            mode: 'voice',
            counts: {
              leads: 1,
              terminal_leads: 1,
              open_attention: 1,
              delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
            },
            agent_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.resume('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      campaignId: 'test-value',
      callName: 'test-value',
      agentId: 'test-value',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      status: 'draft',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      source: 'ui',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      updatedAtUnix: 1,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      channel: 'phone',
      mode: 'voice',
      counts: {
        leads: 1,
        terminalLeads: 1,
        openAttention: 1,
        delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
      },
      agentName: 'test-value',
    });
  });

  it('resume decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.resume('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.resume('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('stop sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign_id: 'test-value',
            call_name: 'test-value',
            agent_id: 'test-value',
            channel_config: { agent_phone_number_id: 'test-value', channel: 'phone' },
            status: 'draft',
            policy: {
              timezone: 'test-value',
              retry: {
                retry_delay_seconds: 1,
                max_short_retries: 0,
                max_total_calls: 1,
                max_callbacks: 0,
                max_redirects: 0,
                rotate_step_seconds: 1,
                max_consecutive_failures_per_number: 1,
              },
              calling_periods: [
                { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
              ],
              date_overrides: [
                { start_date: 'test-value', end_date: 'test-value', name: 'test-value' },
              ],
              data_collection: {
                callback_time: 'test-value',
                redirect_phone_number: 'test-value',
                stop: 'test-value',
                mappings: { key: 'test-value' },
              },
              followup_context: {
                call_type: true,
                previous_conversation_id: true,
                previous_summary: true,
                previous_transcript: true,
              },
            },
            variant: 'simple',
            source: 'ui',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            updated_at_unix: 1,
            branch_id: 'test-value',
            environment: 'test-value',
            target_concurrency_limit: 1,
            channel: 'phone',
            mode: 'voice',
            counts: {
              leads: 1,
              terminal_leads: 1,
              open_attention: 1,
              delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
            },
            agent_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);
    const result = await service.stop('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      campaignId: 'test-value',
      callName: 'test-value',
      agentId: 'test-value',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      status: 'draft',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      source: 'ui',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      updatedAtUnix: 1,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      channel: 'phone',
      mode: 'voice',
      counts: {
        leads: 1,
        terminalLeads: 1,
        openAttention: 1,
        delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
      },
      agentName: 'test-value',
    });
  });

  it('stop decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OutboundCampaignsClient({ baseUrl } as BaseClientOptions);

    await expect(service.stop('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.stop('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

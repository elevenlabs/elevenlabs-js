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
import { LeadsClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/leads/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('LeadsClient (wire)', () => {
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
            leads: [
              {
                lead_id: 'test-value',
                recipient_id: 'test-value',
                phone_number: 'test-value',
                phone_numbers: ['test-value'],
                phone_numbers_index: 1,
                timezone_override: 'test-value',
                user_id: 'test-value',
                attempt_count: 1,
                failure_count: 1,
                callback_count: 1,
                redirect_count: 1,
                do_not_call: true,
                terminal_disposition: 'campaign_ended',
                created_at_unix: 1,
                updated_at_unix: 1,
                dynamic_variables: { key: {} },
                overrides: {
                  language: 'test-value',
                  first_message: 'test-value',
                  prompt: 'test-value',
                  voice_id: 'test-value',
                },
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      pageSize: 1,
      search: 'test-value',
      status: 'in_progress',
      disposition: [],
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('status')).toBe('in_progress');
    // 'disposition' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('disposition')).toBe(false);
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      leads: [
        {
          leadId: 'test-value',
          recipientId: 'test-value',
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          phoneNumbersIndex: 1,
          timezoneOverride: 'test-value',
          userId: 'test-value',
          attemptCount: 1,
          failureCount: 1,
          callbackCount: 1,
          redirectCount: 1,
          doNotCall: true,
          terminalDisposition: 'campaign_ended',
          createdAtUnix: 1,
          updatedAtUnix: 1,
          dynamicVariables: { key: {} },
          overrides: {
            language: 'test-value',
            firstMessage: 'test-value',
            prompt: 'test-value',
            voiceId: 'test-value',
          },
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', {
        pageSize: 1,
        search: 'test-value',
        status: 'in_progress',
        disposition: [],
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', {
        pageSize: 1,
        search: 'test-value',
        status: 'in_progress',
        disposition: [],
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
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
            added: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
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
      added: 1,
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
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
            lead_id: 'test-value',
            recipient_id: 'test-value',
            phone_number: 'test-value',
            phone_numbers: ['test-value'],
            phone_numbers_index: 1,
            timezone_override: 'test-value',
            user_id: 'test-value',
            attempt_count: 1,
            failure_count: 1,
            callback_count: 1,
            redirect_count: 1,
            do_not_call: true,
            terminal_disposition: 'campaign_ended',
            created_at_unix: 1,
            updated_at_unix: 1,
            dynamic_variables: { key: {} },
            overrides: {
              language: 'test-value',
              first_message: 'test-value',
              prompt: 'test-value',
              voice_id: 'test-value',
            },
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
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      leadId: 'test-value',
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      phoneNumbersIndex: 1,
      timezoneOverride: 'test-value',
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            campaign_id: 'test-value',
            lead_id: 'test-value',
            has_calls_in_flight: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      campaignId: 'test-value',
      leadId: 'test-value',
      hasCallsInFlight: true,
    });
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new LeadsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

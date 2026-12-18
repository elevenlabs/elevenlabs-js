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
import { BatchCallsClient } from '../../../../../../../../src/api/resources/agents/resources/batchCalls/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('BatchCallsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {},
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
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
      scheduledTimeUnix: 1,
      agentPhoneNumberId: 'test-value',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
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
          id: 'test-value',
          phone_number: 'test-value',
          whatsapp_user_id: 'test-value',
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
      scheduled_time_unix: 1,
      agent_phone_number_id: 'test-value',
      whatsapp_params: {
        whatsapp_phone_number_id: 'test-value',
        whatsapp_call_permission_request_template_name: 'test-value',
        whatsapp_call_permission_request_template_language_code: 'test-value',
      },
      timezone: 'test-value',
      branch_id: 'test-value',
      environment: 'test-value',
      telephony_call_config: {
        ringing_timeout_secs: 1,
        twilio_call_recording_enabled: true,
        twilio_machine_detection: {},
      },
      target_concurrency_limit: 1,
    });
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        callName: 'test-value',
        agentId: 'test-value',
        recipients: [
          {
            id: 'test-value',
            phoneNumber: 'test-value',
            whatsappUserId: 'test-value',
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
        scheduledTimeUnix: 1,
        agentPhoneNumberId: 'test-value',
        whatsappParams: {
          whatsappPhoneNumberId: 'test-value',
          whatsappCallPermissionRequestTemplateName: 'test-value',
          whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        },
        timezone: 'test-value',
        branchId: 'test-value',
        environment: 'test-value',
        telephonyCallConfig: {
          ringingTimeoutSecs: 1,
          twilioCallRecordingEnabled: true,
          twilioMachineDetection: {},
        },
        targetConcurrencyLimit: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        callName: 'test-value',
        agentId: 'test-value',
        recipients: [
          {
            id: 'test-value',
            phoneNumber: 'test-value',
            whatsappUserId: 'test-value',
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
        scheduledTimeUnix: 1,
        agentPhoneNumberId: 'test-value',
        whatsappParams: {
          whatsappPhoneNumberId: 'test-value',
          whatsappCallPermissionRequestTemplateName: 'test-value',
          whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        },
        timezone: 'test-value',
        branchId: 'test-value',
        environment: 'test-value',
        telephonyCallConfig: {
          ringingTimeoutSecs: 1,
          twilioCallRecordingEnabled: true,
          twilioMachineDetection: {},
        },
        targetConcurrencyLimit: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            batch_calls: [
              {
                id: 'test-value',
                phone_number_id: 'test-value',
                phone_provider: 'twilio',
                whatsapp_params: {
                  whatsapp_phone_number_id: 'test-value',
                  whatsapp_call_permission_request_template_name: 'test-value',
                  whatsapp_call_permission_request_template_language_code: 'test-value',
                },
                name: 'test-value',
                agent_id: 'test-value',
                branch_id: 'test-value',
                environment: 'test-value',
                created_at_unix: 1,
                scheduled_time_unix: 1,
                timezone: 'test-value',
                total_calls_dispatched: 1,
                total_calls_scheduled: 1,
                total_calls_finished: 1,
                last_updated_at_unix: 1,
                status: 'pending',
                retry_count: 1,
                telephony_call_config: {
                  ringing_timeout_secs: 1,
                  twilio_call_recording_enabled: true,
                },
                target_concurrency_limit: 1,
                agent_name: 'test-value',
                branch_name: 'test-value',
              },
            ],
            next_doc: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ limit: 1, lastDoc: 'test-value', agentId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('limit')).toBe('1');
    expect(parsedUrl.searchParams.get('last_doc')).toBe('test-value');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(result).toEqual({
      batchCalls: [
        {
          id: 'test-value',
          phoneNumberId: 'test-value',
          phoneProvider: 'twilio',
          whatsappParams: {
            whatsappPhoneNumberId: 'test-value',
            whatsappCallPermissionRequestTemplateName: 'test-value',
            whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
          },
          name: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          environment: 'test-value',
          createdAtUnix: 1,
          scheduledTimeUnix: 1,
          timezone: 'test-value',
          totalCallsDispatched: 1,
          totalCallsScheduled: 1,
          totalCallsFinished: 1,
          lastUpdatedAtUnix: 1,
          status: 'pending',
          retryCount: 1,
          telephonyCallConfig: { ringingTimeoutSecs: 1, twilioCallRecordingEnabled: true },
          targetConcurrencyLimit: 1,
          agentName: 'test-value',
          branchName: 'test-value',
        },
      ],
      nextDoc: 'test-value',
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ limit: 1, lastDoc: 'test-value', agentId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ limit: 1, lastDoc: 'test-value', agentId: 'test-value' }),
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
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {},
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
            recipients: [
              {
                id: 'test-value',
                phone_number: 'test-value',
                whatsapp_user_id: 'test-value',
                status: 'pending',
                created_at_unix: 1,
                updated_at_unix: 1,
                conversation_id: 'test-value',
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
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
          status: 'pending',
          createdAtUnix: 1,
          updatedAtUnix: 1,
          conversationId: 'test-value',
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 204 });
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('cancel sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {},
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.cancel('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
    });
  });

  it('cancel decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.cancel('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.cancel('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('retry sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            phone_number_id: 'test-value',
            phone_provider: 'twilio',
            whatsapp_params: {
              whatsapp_phone_number_id: 'test-value',
              whatsapp_call_permission_request_template_name: 'test-value',
              whatsapp_call_permission_request_template_language_code: 'test-value',
            },
            name: 'test-value',
            agent_id: 'test-value',
            branch_id: 'test-value',
            environment: 'test-value',
            created_at_unix: 1,
            scheduled_time_unix: 1,
            timezone: 'test-value',
            total_calls_dispatched: 1,
            total_calls_scheduled: 1,
            total_calls_finished: 1,
            last_updated_at_unix: 1,
            status: 'pending',
            retry_count: 1,
            telephony_call_config: {
              ringing_timeout_secs: 1,
              twilio_call_recording_enabled: true,
              twilio_machine_detection: {},
            },
            target_concurrency_limit: 1,
            agent_name: 'test-value',
            branch_name: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);
    const result = await service.retry('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
    });
  });

  it('retry decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new BatchCallsClient({ baseUrl } as BaseClientOptions);

    await expect(service.retry('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.retry('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

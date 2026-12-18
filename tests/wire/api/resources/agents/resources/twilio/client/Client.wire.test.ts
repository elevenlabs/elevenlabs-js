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
import { TwilioClient } from '../../../../../../../../src/api/resources/agents/resources/twilio/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TwilioClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('outboundCall sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            success: true,
            message: 'test-value',
            conversation_id: 'test-value',
            callSid: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TwilioClient({ baseUrl } as BaseClientOptions);
    const result = await service.outboundCall({
      agentId: 'test-value',
      agentPhoneNumberId: 'test-value',
      toNumber: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
      callRecordingEnabled: true,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      agent_id: 'test-value',
      agent_phone_number_id: 'test-value',
      to_number: 'test-value',
      conversation_initiation_client_data: {
        conversation_config_override: {},
        custom_llm_extra_body: { key: {} },
        user_id: 'test-value',
        source_info: { version: 'test-value' },
        branch_id: 'test-value',
        environment: 'test-value',
        starting_workflow_node_id: 'test-value',
        procedure_ids: ['test-value'],
        start_procedure_ids: ['test-value'],
        dynamic_variables: { key: {} },
      },
      call_recording_enabled: true,
      telephony_call_config: {
        ringing_timeout_secs: 1,
        twilio_call_recording_enabled: true,
        twilio_machine_detection: {},
      },
    });
    expect(result).toEqual({
      success: true,
      message: 'test-value',
      conversationId: 'test-value',
      callSid: 'test-value',
    });
  });

  it('outboundCall decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TwilioClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.outboundCall({
        agentId: 'test-value',
        agentPhoneNumberId: 'test-value',
        toNumber: 'test-value',
        conversationInitiationClientData: {
          conversationConfigOverride: {},
          customLlmExtraBody: { key: {} },
          userId: 'test-value',
          sourceInfo: { version: 'test-value' },
          branchId: 'test-value',
          environment: 'test-value',
          startingWorkflowNodeId: 'test-value',
          procedureIds: ['test-value'],
          startProcedureIds: ['test-value'],
          dynamicVariables: { key: {} },
        },
        callRecordingEnabled: true,
        telephonyCallConfig: {
          ringingTimeoutSecs: 1,
          twilioCallRecordingEnabled: true,
          twilioMachineDetection: {},
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.outboundCall({
        agentId: 'test-value',
        agentPhoneNumberId: 'test-value',
        toNumber: 'test-value',
        conversationInitiationClientData: {
          conversationConfigOverride: {},
          customLlmExtraBody: { key: {} },
          userId: 'test-value',
          sourceInfo: { version: 'test-value' },
          branchId: 'test-value',
          environment: 'test-value',
          startingWorkflowNodeId: 'test-value',
          procedureIds: ['test-value'],
          startProcedureIds: ['test-value'],
          dynamicVariables: { key: {} },
        },
        callRecordingEnabled: true,
        telephonyCallConfig: {
          ringingTimeoutSecs: 1,
          twilioCallRecordingEnabled: true,
          twilioMachineDetection: {},
        },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

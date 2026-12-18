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
import { WhatsappClient } from '../../../../../../../../src/api/resources/agents/resources/whatsapp/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('WhatsappClient (wire)', () => {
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
          JSON.stringify({ success: true, message: 'test-value', conversation_id: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);
    const result = await service.outboundCall({
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      whatsappCallPermissionRequestTemplateName: 'test-value',
      whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      agentId: 'test-value',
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      whatsapp_phone_number_id: 'test-value',
      whatsapp_user_id: 'test-value',
      whatsapp_call_permission_request_template_name: 'test-value',
      whatsapp_call_permission_request_template_language_code: 'test-value',
      agent_id: 'test-value',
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
    });
    expect(result).toEqual({ success: true, message: 'test-value', conversationId: 'test-value' });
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

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.outboundCall({
        whatsappPhoneNumberId: 'test-value',
        whatsappUserId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        agentId: 'test-value',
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.outboundCall({
        whatsappPhoneNumberId: 'test-value',
        whatsappUserId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        agentId: 'test-value',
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
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('outboundMessage sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ conversation_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);
    const result = await service.outboundMessage({
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      templateName: 'test-value',
      templateLanguageCode: 'test-value',
      templateParams: [
        {
          parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
          type: 'header',
        },
      ],
      agentId: 'test-value',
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      whatsapp_phone_number_id: 'test-value',
      whatsapp_user_id: 'test-value',
      template_name: 'test-value',
      template_language_code: 'test-value',
      template_params: [
        {
          parameters: [{ parameter_name: 'test-value', text: 'test-value', type: 'text' }],
          type: 'header',
        },
      ],
      agent_id: 'test-value',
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
    });
    expect(result).toEqual({ conversationId: 'test-value' });
  });

  it('outboundMessage decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WhatsappClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.outboundMessage({
        whatsappPhoneNumberId: 'test-value',
        whatsappUserId: 'test-value',
        templateName: 'test-value',
        templateLanguageCode: 'test-value',
        templateParams: [
          {
            parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
            type: 'header',
          },
        ],
        agentId: 'test-value',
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.outboundMessage({
        whatsappPhoneNumberId: 'test-value',
        whatsappUserId: 'test-value',
        templateName: 'test-value',
        templateLanguageCode: 'test-value',
        templateParams: [
          {
            parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
            type: 'header',
          },
        ],
        agentId: 'test-value',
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
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});

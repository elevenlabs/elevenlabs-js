import { describe, it, expect } from '@jest/globals';
import {
  agentWorkflowResponseModelNodesValue,
  agentWorkflowResponseModelNodesValueRequest,
  agentWorkflowResponseModelNodesValueResponse,
} from '../../../../src/api/types/AgentWorkflowResponseModelNodesValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentWorkflowResponseModelNodesValue', () => {
  it('accepts branch: WorkflowStartNodeModelOutput', () => {
    const value = {
      type: 'start',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowEndNodeModelOutput', () => {
    const value = {
      type: 'end',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      outcome: 'success',
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowPhoneNumberNodeModelOutput', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: { data: 'test-value', protocolDiscriminator: 'test-value' },
      postDialDigits: { value: 'test-value', type: 'static' },
      type: 'phone_number',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          type: 'twilio',
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            postDialDigits: { value: 'test-value', type: 'static' },
            type: 'twilio_warm_conference_transfer',
          },
        },
      ],
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowOverrideAgentNodeModelOutput', () => {
    const value = {
      type: 'override_agent',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {},
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      additionalToolIds: ['test-value'],
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowStandaloneAgentNodeModelOutput', () => {
    const value = {
      type: 'standalone_agent',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
      nodeId: 'test-value',
      delayMs: 1,
      transferMessage: 'test-value',
      enableTransferredAgentFirstMessage: true,
      preserveClientTtsOverrides: true,
      preserveVoiceSettings: true,
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowToolNodeModelOutput', () => {
    const value = {
      type: 'tool',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      tools: [{ toolId: 'test-value' }],
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowStartProcedureNodeModelOutput', () => {
    const value = {
      type: 'start_procedure',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      procedureId: 'test-value',
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowSayNodeModelOutput', () => {
    const value = {
      type: 'say',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {},
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      additionalToolIds: ['test-value'],
      message: {
        type: 'literal',
        text: 'test-value',
        textTranslations: { key: { value: 'test-value' } },
      },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowUpdateStateNodeModelOutput', () => {
    const value = {
      type: 'update_state',
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      updates: [
        {
          type: 'dynamic_variable',
          variableName: 'test-value',
          expression: { type: 'string_literal', value: 'test-value' },
          required: true,
        },
      ],
    } as never;
    expect(() =>
      agentWorkflowResponseModelNodesValueResponse.parseOrThrow(
        agentWorkflowResponseModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

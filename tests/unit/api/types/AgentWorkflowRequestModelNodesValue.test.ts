import { describe, it, expect } from '@jest/globals';
import {
  agentWorkflowRequestModelNodesValue,
  agentWorkflowRequestModelNodesValueRequest,
  agentWorkflowRequestModelNodesValueResponse,
} from '../../../../src/api/types/AgentWorkflowRequestModelNodesValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentWorkflowRequestModelNodesValue', () => {
  it('accepts branch: WorkflowStartNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      type: 'start',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowEndNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      outcome: 'success',
      type: 'end',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowPhoneNumberNodeModelInput', () => {
    const value = {
      customSipHeaders: [{ key: 'test-value', value: 'test-value', type: 'static' }],
      transferDestination: { phoneNumber: 'test-value', type: 'phone' },
      transferType: 'blind',
      sipReferPlayDialtone: true,
      uui: { data: 'test-value', protocolDiscriminator: 'test-value' },
      postDialDigits: { value: 'test-value', type: 'static' },
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      providerConfigs: [
        {
          config: {
            transferDestination: { destination: 'test-value', type: 'phone' },
            type: 'twilio_warm_conference_transfer',
          },
          type: 'twilio',
        },
      ],
      type: 'phone_number',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowOverrideAgentNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {},
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      additionalToolIds: ['test-value'],
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
      type: 'override_agent',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowStandaloneAgentNodeModelInput', () => {
    const value = {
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
      type: 'standalone_agent',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowToolNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      tools: [{ toolId: 'test-value' }],
      type: 'tool',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowStartProcedureNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      procedureId: 'test-value',
      type: 'start_procedure',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowSayNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {},
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
      type: 'say',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowUpdateStateNodeModelInput', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      updates: [
        {
          variableName: 'test-value',
          expression: { value: 'test-value', type: 'string_literal' },
          required: true,
        },
      ],
      type: 'update_state',
    } as never;
    expect(() =>
      agentWorkflowRequestModelNodesValueResponse.parseOrThrow(
        agentWorkflowRequestModelNodesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

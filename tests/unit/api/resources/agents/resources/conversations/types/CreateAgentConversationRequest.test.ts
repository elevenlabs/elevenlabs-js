import { describe, it, expect } from '@jest/globals';
import {
  createAgentConversationRequest,
  createAgentConversationRequestRequest,
  createAgentConversationRequestResponse,
} from '../../../../../../../../src/api/resources/agents/resources/conversations/types/CreateAgentConversationRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateAgentConversationRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      agent: {
        type: 'persisted',
        agentId: 'test-value',
        branchId: 'test-value',
        overrides: {
          prompt: 'test-value',
          language: 'test-value',
          toolIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          knowledgeBaseIds: ['test-value'],
          procedureIds: ['test-value'],
          customLlmExtraBody: { key: {} },
        },
      },
      environment: 'test-value',
      userId: 'test-value',
      dynamicVariables: { key: {} },
    } as never;
    const wire = createAgentConversationRequestRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environment', () => {
    const value = {
      agent: {
        type: 'persisted',
        agentId: 'test-value',
        branchId: 'test-value',
        overrides: {
          prompt: 'test-value',
          language: 'test-value',
          toolIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          knowledgeBaseIds: ['test-value'],
          procedureIds: ['test-value'],
          customLlmExtraBody: { key: {} },
        },
      },
      userId: 'test-value',
      dynamicVariables: { key: {} },
    } as never;
    const wire = createAgentConversationRequestRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userId', () => {
    const value = {
      agent: {
        type: 'persisted',
        agentId: 'test-value',
        branchId: 'test-value',
        overrides: {
          prompt: 'test-value',
          language: 'test-value',
          toolIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          knowledgeBaseIds: ['test-value'],
          procedureIds: ['test-value'],
          customLlmExtraBody: { key: {} },
        },
      },
      environment: 'test-value',
      dynamicVariables: { key: {} },
    } as never;
    const wire = createAgentConversationRequestRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariables', () => {
    const value = {
      agent: {
        type: 'persisted',
        agentId: 'test-value',
        branchId: 'test-value',
        overrides: {
          prompt: 'test-value',
          language: 'test-value',
          toolIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          knowledgeBaseIds: ['test-value'],
          procedureIds: ['test-value'],
          customLlmExtraBody: { key: {} },
        },
      },
      environment: 'test-value',
      userId: 'test-value',
    } as never;
    const wire = createAgentConversationRequestRequest.jsonOrThrow(value);
    const roundTripped = createAgentConversationRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  agentMessagesPersistedAgent,
  agentMessagesPersistedAgentRequest,
  agentMessagesPersistedAgentResponse,
} from '../../../../src/api/types/AgentMessagesPersistedAgent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentMessagesPersistedAgent', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'persisted',
      agentId: 'test-value',
      branchId: 'test-value',
      overrides: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        language: 'test-value',
        toolIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBaseIds: ['test-value'],
        procedureIds: ['test-value'],
        customLlmExtraBody: { key: {} },
      },
    } as never;
    const wire = agentMessagesPersistedAgentRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesPersistedAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      type: 'persisted',
      agentId: 'test-value',
      overrides: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        language: 'test-value',
        toolIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBaseIds: ['test-value'],
        procedureIds: ['test-value'],
        customLlmExtraBody: { key: {} },
      },
    } as never;
    const wire = agentMessagesPersistedAgentRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesPersistedAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overrides', () => {
    const value = { type: 'persisted', agentId: 'test-value', branchId: 'test-value' } as never;
    const wire = agentMessagesPersistedAgentRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesPersistedAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      type: 'persisted',
      agentId: 42,
      branchId: 'test-value',
      overrides: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        language: 'test-value',
        toolIds: ['test-value'],
        nativeMcpServerIds: ['test-value'],
        knowledgeBaseIds: ['test-value'],
        procedureIds: ['test-value'],
        customLlmExtraBody: { key: {} },
      },
    } as unknown;
    expect(() => agentMessagesPersistedAgentRequest.jsonOrThrow(value)).toThrow();
  });
});

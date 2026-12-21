import { describe, it, expect } from '@jest/globals';
import {
  agentMessagesOverrides,
  agentMessagesOverridesRequest,
  agentMessagesOverridesResponse,
} from '../../../../src/api/types/AgentMessagesOverrides';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentMessagesOverrides', () => {
  it('round-trips fully populated', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      language: 'test-value',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      llm: 'gpt-4o-mini',
      language: 'test-value',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
    const value = {
      prompt: 'test-value',
      language: 'test-value',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolIds', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      language: 'test-value',
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nativeMcpServerIds', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      language: 'test-value',
      toolIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit knowledgeBaseIds', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      language: 'test-value',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      procedureIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit procedureIds', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      language: 'test-value',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      customLlmExtraBody: { key: {} },
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customLlmExtraBody', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      language: 'test-value',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBaseIds: ['test-value'],
      procedureIds: ['test-value'],
    } as never;
    const wire = agentMessagesOverridesRequest.jsonOrThrow(value);
    const roundTripped = agentMessagesOverridesResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

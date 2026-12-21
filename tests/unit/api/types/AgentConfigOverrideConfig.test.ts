import { describe, it, expect } from '@jest/globals';
import {
  agentConfigOverrideConfig,
  agentConfigOverrideConfigRequest,
  agentConfigOverrideConfigResponse,
} from '../../../../src/api/types/AgentConfigOverrideConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentConfigOverrideConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      firstMessage: true,
      language: true,
      maxConversationDurationMessage: true,
      prompt: {
        prompt: true,
        llm: true,
        reasoningEffort: true,
        toolIds: true,
        toolIdsStrict: true,
        nativeMcpServerIds: true,
        knowledgeBase: true,
      },
    } as never;
    const wire = agentConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessage', () => {
    const value = {
      language: true,
      maxConversationDurationMessage: true,
      prompt: {
        prompt: true,
        llm: true,
        reasoningEffort: true,
        toolIds: true,
        toolIdsStrict: true,
        nativeMcpServerIds: true,
        knowledgeBase: true,
      },
    } as never;
    const wire = agentConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      firstMessage: true,
      maxConversationDurationMessage: true,
      prompt: {
        prompt: true,
        llm: true,
        reasoningEffort: true,
        toolIds: true,
        toolIdsStrict: true,
        nativeMcpServerIds: true,
        knowledgeBase: true,
      },
    } as never;
    const wire = agentConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxConversationDurationMessage', () => {
    const value = {
      firstMessage: true,
      language: true,
      prompt: {
        prompt: true,
        llm: true,
        reasoningEffort: true,
        toolIds: true,
        toolIdsStrict: true,
        nativeMcpServerIds: true,
        knowledgeBase: true,
      },
    } as never;
    const wire = agentConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      firstMessage: true,
      language: true,
      maxConversationDurationMessage: true,
    } as never;
    const wire = agentConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = agentConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

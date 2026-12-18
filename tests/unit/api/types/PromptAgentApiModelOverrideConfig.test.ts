import { describe, it, expect } from '@jest/globals';
import {
  promptAgentApiModelOverrideConfig,
  promptAgentApiModelOverrideConfigRequest,
  promptAgentApiModelOverrideConfigResponse,
} from '../../../../src/api/types/PromptAgentApiModelOverrideConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PromptAgentApiModelOverrideConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      prompt: true,
      llm: true,
      reasoningEffort: true,
      toolIds: true,
      toolIdsStrict: true,
      nativeMcpServerIds: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      llm: true,
      reasoningEffort: true,
      toolIds: true,
      toolIdsStrict: true,
      nativeMcpServerIds: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
    const value = {
      prompt: true,
      reasoningEffort: true,
      toolIds: true,
      toolIdsStrict: true,
      nativeMcpServerIds: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reasoningEffort', () => {
    const value = {
      prompt: true,
      llm: true,
      toolIds: true,
      toolIdsStrict: true,
      nativeMcpServerIds: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolIds', () => {
    const value = {
      prompt: true,
      llm: true,
      reasoningEffort: true,
      toolIdsStrict: true,
      nativeMcpServerIds: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolIdsStrict', () => {
    const value = {
      prompt: true,
      llm: true,
      reasoningEffort: true,
      toolIds: true,
      nativeMcpServerIds: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nativeMcpServerIds', () => {
    const value = {
      prompt: true,
      llm: true,
      reasoningEffort: true,
      toolIds: true,
      toolIdsStrict: true,
      knowledgeBase: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit knowledgeBase', () => {
    const value = {
      prompt: true,
      llm: true,
      reasoningEffort: true,
      toolIds: true,
      toolIdsStrict: true,
      nativeMcpServerIds: true,
    } as never;
    const wire = promptAgentApiModelOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = promptAgentApiModelOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  mcpToolConfigOverrideCreateRequestModelToolCallSound,
  mcpToolConfigOverrideCreateRequestModelToolCallSoundRequest,
  mcpToolConfigOverrideCreateRequestModelToolCallSoundResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideCreateRequestModelToolCallSound';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolConfigOverrideCreateRequestModelToolCallSound', () => {
  it('accepts branch: ToolCallSoundType', () => {
    const value = 'typing' as never;
    expect(() =>
      mcpToolConfigOverrideCreateRequestModelToolCallSoundResponse.parseOrThrow(
        mcpToolConfigOverrideCreateRequestModelToolCallSoundRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ToolCallSound23', () => {
    const value = 'off' as never;
    expect(() =>
      mcpToolConfigOverrideCreateRequestModelToolCallSoundResponse.parseOrThrow(
        mcpToolConfigOverrideCreateRequestModelToolCallSoundRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

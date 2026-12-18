import { describe, it, expect } from '@jest/globals';
import {
  mcpToolConfigOverrideCreateRequestModelInputOverridesValue,
  mcpToolConfigOverrideCreateRequestModelInputOverridesValueRequest,
  mcpToolConfigOverrideCreateRequestModelInputOverridesValueResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideCreateRequestModelInputOverridesValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolConfigOverrideCreateRequestModelInputOverridesValue', () => {
  it('accepts branch: ConstantSchemaOverride', () => {
    const value = { constantValue: 'test-value', source: 'constant' } as never;
    expect(() =>
      mcpToolConfigOverrideCreateRequestModelInputOverridesValueResponse.parseOrThrow(
        mcpToolConfigOverrideCreateRequestModelInputOverridesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DynamicVariableSchemaOverride', () => {
    const value = { dynamicVariable: 'test-value', source: 'dynamic_variable' } as never;
    expect(() =>
      mcpToolConfigOverrideCreateRequestModelInputOverridesValueResponse.parseOrThrow(
        mcpToolConfigOverrideCreateRequestModelInputOverridesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: LlmSchemaOverride', () => {
    const value = { prompt: 'test-value', source: 'llm' } as never;
    expect(() =>
      mcpToolConfigOverrideCreateRequestModelInputOverridesValueResponse.parseOrThrow(
        mcpToolConfigOverrideCreateRequestModelInputOverridesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: OmitSchemaOverride', () => {
    const value = { source: 'omit' } as never;
    expect(() =>
      mcpToolConfigOverrideCreateRequestModelInputOverridesValueResponse.parseOrThrow(
        mcpToolConfigOverrideCreateRequestModelInputOverridesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

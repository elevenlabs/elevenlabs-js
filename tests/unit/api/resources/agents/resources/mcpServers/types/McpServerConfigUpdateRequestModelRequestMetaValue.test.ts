import { describe, it, expect } from '@jest/globals';
import {
  mcpServerConfigUpdateRequestModelRequestMetaValue,
  mcpServerConfigUpdateRequestModelRequestMetaValueRequest,
  mcpServerConfigUpdateRequestModelRequestMetaValueResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mcpServers/types/McpServerConfigUpdateRequestModelRequestMetaValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServerConfigUpdateRequestModelRequestMetaValue', () => {
  it('accepts branch: 0', () => {
    const value = 'test-value' as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 1', () => {
    const value = 1 as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 2', () => {
    const value = 1 as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 3', () => {
    const value = true as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConvAiSecretLocator', () => {
    const value = { secretId: 'test-value' } as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConvAiDynamicVariable', () => {
    const value = { variableName: 'test-value' } as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConvAiEnvVarLocator', () => {
    const value = { envVarLabel: 'test-value' } as never;
    expect(() =>
      mcpServerConfigUpdateRequestModelRequestMetaValueResponse.parseOrThrow(
        mcpServerConfigUpdateRequestModelRequestMetaValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

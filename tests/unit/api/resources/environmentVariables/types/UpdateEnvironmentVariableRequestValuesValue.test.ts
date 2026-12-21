import { describe, it, expect } from '@jest/globals';
import {
  updateEnvironmentVariableRequestValuesValue,
  updateEnvironmentVariableRequestValuesValueRequest,
  updateEnvironmentVariableRequestValuesValueResponse,
} from '../../../../../../src/api/resources/environmentVariables/types/UpdateEnvironmentVariableRequestValuesValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateEnvironmentVariableRequestValuesValue', () => {
  it('accepts branch: 0', () => {
    const value = 'test-value' as never;
    expect(() =>
      updateEnvironmentVariableRequestValuesValueResponse.parseOrThrow(
        updateEnvironmentVariableRequestValuesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: EnvironmentVariableSecretValueRequest', () => {
    const value = { secretId: 'test-value' } as never;
    expect(() =>
      updateEnvironmentVariableRequestValuesValueResponse.parseOrThrow(
        updateEnvironmentVariableRequestValuesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: EnvironmentVariableAuthConnectionValueRequest', () => {
    const value = { authConnectionId: 'test-value' } as never;
    expect(() =>
      updateEnvironmentVariableRequestValuesValueResponse.parseOrThrow(
        updateEnvironmentVariableRequestValuesValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

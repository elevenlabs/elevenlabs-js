import { describe, it, expect } from '@jest/globals';
import {
  environmentVariableSecretValue,
  environmentVariableSecretValueRequest,
  environmentVariableSecretValueResponse,
} from '../../../../src/api/types/EnvironmentVariableSecretValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EnvironmentVariableSecretValue', () => {
  it('round-trips fully populated', () => {
    const value = { secretId: 'test-value' } as never;
    const wire = environmentVariableSecretValueRequest.jsonOrThrow(value);
    const roundTripped = environmentVariableSecretValueResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string secretId', () => {
    const value = { secretId: 42 } as unknown;
    expect(() => environmentVariableSecretValueRequest.jsonOrThrow(value)).toThrow();
  });
});

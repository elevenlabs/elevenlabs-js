import { describe, it, expect } from '@jest/globals';
import {
  environmentVariableAuthConnectionValueRequest_3,
  environmentVariableAuthConnectionValueRequestRequest,
  environmentVariableAuthConnectionValueRequestResponse,
} from '../../../../src/api/types/EnvironmentVariableAuthConnectionValueRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EnvironmentVariableAuthConnectionValueRequest', () => {
  it('round-trips fully populated', () => {
    const value = { authConnectionId: 'test-value' } as never;
    const wire = environmentVariableAuthConnectionValueRequestRequest.jsonOrThrow(value);
    const roundTripped = environmentVariableAuthConnectionValueRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string authConnectionId', () => {
    const value = { authConnectionId: 42 } as unknown;
    expect(() => environmentVariableAuthConnectionValueRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

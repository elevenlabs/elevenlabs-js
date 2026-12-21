import { describe, it, expect } from '@jest/globals';
import {
  environmentAuthConnectionLocator,
  environmentAuthConnectionLocatorRequest,
  environmentAuthConnectionLocatorResponse,
} from '../../../../src/api/types/EnvironmentAuthConnectionLocator';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EnvironmentAuthConnectionLocator', () => {
  it('round-trips fully populated', () => {
    const value = { envVarLabel: 'test-value' } as never;
    const wire = environmentAuthConnectionLocatorRequest.jsonOrThrow(value);
    const roundTripped = environmentAuthConnectionLocatorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string envVarLabel', () => {
    const value = { envVarLabel: 42 } as unknown;
    expect(() => environmentAuthConnectionLocatorRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  reassignPhoneRequest,
  reassignPhoneRequestRequest,
  reassignPhoneRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/phoneNumbers/types/ReassignPhoneRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReassignPhoneRequest', () => {
  it('round-trips fully populated', () => {
    const value = { customerFacingAgentId: 'test-value' } as never;
    const wire = reassignPhoneRequestRequest.jsonOrThrow(value);
    const roundTripped = reassignPhoneRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string customerFacingAgentId', () => {
    const value = { customerFacingAgentId: 42 } as unknown;
    expect(() => reassignPhoneRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

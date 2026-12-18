import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateTransferRuleRequest,
  receptionUpdateTransferRuleRequestRequest,
  receptionUpdateTransferRuleRequestResponse,
} from '../../../../../../../../../../src/api/resources/reception/resources/receptionists/resources/transferRules/types/ReceptionUpdateTransferRuleRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateTransferRuleRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
    } as never;
    const wire = receptionUpdateTransferRuleRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateTransferRuleRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postDialDigits', () => {
    const value = {
      label: 'test-value',
      phoneNumber: 'test-value',
      condition: 'test-value',
    } as never;
    const wire = receptionUpdateTransferRuleRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateTransferRuleRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string label', () => {
    const value = {
      label: 42,
      phoneNumber: 'test-value',
      condition: 'test-value',
      postDialDigits: 'test-value',
    } as unknown;
    expect(() => receptionUpdateTransferRuleRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

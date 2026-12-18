import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateAgentRuleRequest,
  receptionUpdateAgentRuleRequestRequest,
  receptionUpdateAgentRuleRequestResponse,
} from '../../../../../../../../../../src/api/resources/reception/resources/receptionists/resources/rules/types/ReceptionUpdateAgentRuleRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateAgentRuleRequest', () => {
  it('round-trips fully populated', () => {
    const value = { title: 'test-value', description: 'test-value', priority: 'strict' } as never;
    const wire = receptionUpdateAgentRuleRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentRuleRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = { title: 'test-value', description: 'test-value' } as never;
    const wire = receptionUpdateAgentRuleRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateAgentRuleRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = { title: 42, description: 'test-value', priority: 'strict' } as unknown;
    expect(() => receptionUpdateAgentRuleRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

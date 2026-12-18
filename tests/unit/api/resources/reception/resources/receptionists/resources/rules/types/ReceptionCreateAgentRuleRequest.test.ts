import { describe, it, expect } from '@jest/globals';
import {
  receptionCreateAgentRuleRequest,
  receptionCreateAgentRuleRequestRequest,
  receptionCreateAgentRuleRequestResponse,
} from '../../../../../../../../../../src/api/resources/reception/resources/receptionists/resources/rules/types/ReceptionCreateAgentRuleRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionCreateAgentRuleRequest', () => {
  it('round-trips fully populated', () => {
    const value = { title: 'test-value', description: 'test-value', priority: 'strict' } as never;
    const wire = receptionCreateAgentRuleRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionCreateAgentRuleRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = { title: 'test-value', description: 'test-value' } as never;
    const wire = receptionCreateAgentRuleRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionCreateAgentRuleRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = { title: 42, description: 'test-value', priority: 'strict' } as unknown;
    expect(() => receptionCreateAgentRuleRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

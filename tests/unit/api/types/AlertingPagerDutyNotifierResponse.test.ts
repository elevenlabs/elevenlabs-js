import { describe, it, expect } from '@jest/globals';
import {
  alertingPagerDutyNotifierResponse_3,
  alertingPagerDutyNotifierResponseRequest,
  alertingPagerDutyNotifierResponseResponse,
} from '../../../../src/api/types/AlertingPagerDutyNotifierResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AlertingPagerDutyNotifierResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'integration',
      integrationType: 'pagerduty',
      connectionId: 'test-value',
    } as never;
    const wire = alertingPagerDutyNotifierResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingPagerDutyNotifierResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { integrationType: 'pagerduty', connectionId: 'test-value' } as never;
    const wire = alertingPagerDutyNotifierResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingPagerDutyNotifierResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit integrationType', () => {
    const value = { type: 'integration', connectionId: 'test-value' } as never;
    const wire = alertingPagerDutyNotifierResponseRequest.jsonOrThrow(value);
    const roundTripped = alertingPagerDutyNotifierResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string connectionId', () => {
    const value = {
      type: 'integration',
      integrationType: 'pagerduty',
      connectionId: 42,
    } as unknown;
    expect(() => alertingPagerDutyNotifierResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

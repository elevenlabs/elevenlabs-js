import { describe, it, expect } from '@jest/globals';
import {
  smsConversationInfo,
  smsConversationInfoRequest,
  smsConversationInfoResponse,
} from '../../../../src/api/types/SmsConversationInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SmsConversationInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      smsUserPhoneNumber: 'test-value',
      agentPhoneNumber: 'test-value',
    } as never;
    const wire = smsConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = smsConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumberId', () => {
    const value = {
      direction: 'inbound',
      smsUserPhoneNumber: 'test-value',
      agentPhoneNumber: 'test-value',
    } as never;
    const wire = smsConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = smsConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentPhoneNumber', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      smsUserPhoneNumber: 'test-value',
    } as never;
    const wire = smsConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = smsConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string smsUserPhoneNumber', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      smsUserPhoneNumber: 42,
      agentPhoneNumber: 'test-value',
    } as unknown;
    expect(() => smsConversationInfoRequest.jsonOrThrow(value)).toThrow();
  });
});

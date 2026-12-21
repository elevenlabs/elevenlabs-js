import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTwilioPhoneCallModel,
  conversationHistoryTwilioPhoneCallModelRequest,
  conversationHistoryTwilioPhoneCallModelResponse,
} from '../../../../src/api/types/ConversationHistoryTwilioPhoneCallModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTwilioPhoneCallModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      streamSid: 'test-value',
      callSid: 'test-value',
    } as never;
    const wire = conversationHistoryTwilioPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTwilioPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callResult', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      streamSid: 'test-value',
      callSid: 'test-value',
    } as never;
    const wire = conversationHistoryTwilioPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTwilioPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumberId', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 42,
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      streamSid: 'test-value',
      callSid: 'test-value',
    } as unknown;
    expect(() => conversationHistoryTwilioPhoneCallModelRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryMetadataCommonModelPhoneCall,
  conversationHistoryMetadataCommonModelPhoneCallRequest,
  conversationHistoryMetadataCommonModelPhoneCallResponse,
} from '../../../../src/api/types/ConversationHistoryMetadataCommonModelPhoneCall';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryMetadataCommonModelPhoneCall', () => {
  it('accepts branch: ConversationHistoryTwilioPhoneCallModel', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      type: 'twilio',
      streamSid: 'test-value',
      callSid: 'test-value',
    } as never;
    expect(() =>
      conversationHistoryMetadataCommonModelPhoneCallResponse.parseOrThrow(
        conversationHistoryMetadataCommonModelPhoneCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryExotelPhoneCallModel', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      streamSid: 'test-value',
      callSid: 'test-value',
      type: 'exotel',
    } as never;
    expect(() =>
      conversationHistoryMetadataCommonModelPhoneCallResponse.parseOrThrow(
        conversationHistoryMetadataCommonModelPhoneCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistorySipTrunkingPhoneCallModel', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      type: 'sip_trunking',
      callId: 'test-value',
      callSid: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      sipHeaderDynamicVariables: { key: 'test-value' },
    } as never;
    expect(() =>
      conversationHistoryMetadataCommonModelPhoneCallResponse.parseOrThrow(
        conversationHistoryMetadataCommonModelPhoneCallRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

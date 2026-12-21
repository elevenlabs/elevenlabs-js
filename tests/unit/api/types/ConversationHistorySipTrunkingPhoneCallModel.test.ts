import { describe, it, expect } from '@jest/globals';
import {
  conversationHistorySipTrunkingPhoneCallModel,
  conversationHistorySipTrunkingPhoneCallModelRequest,
  conversationHistorySipTrunkingPhoneCallModelResponse,
} from '../../../../src/api/types/ConversationHistorySipTrunkingPhoneCallModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistorySipTrunkingPhoneCallModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      callId: 'test-value',
      callSid: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      sipHeaderDynamicVariables: { key: 'test-value' },
    } as never;
    const wire = conversationHistorySipTrunkingPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistorySipTrunkingPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callResult', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callId: 'test-value',
      callSid: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      sipHeaderDynamicVariables: { key: 'test-value' },
    } as never;
    const wire = conversationHistorySipTrunkingPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistorySipTrunkingPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callId', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      callSid: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      sipHeaderDynamicVariables: { key: 'test-value' },
    } as never;
    const wire = conversationHistorySipTrunkingPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistorySipTrunkingPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conferenceTransferSipCallId', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      callId: 'test-value',
      callSid: 'test-value',
      sipHeaderDynamicVariables: { key: 'test-value' },
    } as never;
    const wire = conversationHistorySipTrunkingPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistorySipTrunkingPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sipHeaderDynamicVariables', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 'test-value',
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      callId: 'test-value',
      callSid: 'test-value',
      conferenceTransferSipCallId: 'test-value',
    } as never;
    const wire = conversationHistorySipTrunkingPhoneCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistorySipTrunkingPhoneCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string phoneNumberId', () => {
    const value = {
      direction: 'inbound',
      phoneNumberId: 42,
      agentNumber: 'test-value',
      externalNumber: 'test-value',
      callResult: 'answered',
      callId: 'test-value',
      callSid: 'test-value',
      conferenceTransferSipCallId: 'test-value',
      sipHeaderDynamicVariables: { key: 'test-value' },
    } as unknown;
    expect(() => conversationHistorySipTrunkingPhoneCallModelRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  updateWhatsAppAccountRequest,
  updateWhatsAppAccountRequestRequest,
  updateWhatsAppAccountRequestResponse,
} from '../../../../../../../../src/api/resources/agents/resources/whatsappAccounts/types/UpdateWhatsAppAccountRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateWhatsAppAccountRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
    } as never;
    const wire = updateWhatsAppAccountRequestRequest.jsonOrThrow(value);
    const roundTripped = updateWhatsAppAccountRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignedAgentId', () => {
    const value = {
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
    } as never;
    const wire = updateWhatsAppAccountRequestRequest.jsonOrThrow(value);
    const roundTripped = updateWhatsAppAccountRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableMessaging', () => {
    const value = {
      assignedAgentId: 'test-value',
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
    } as never;
    const wire = updateWhatsAppAccountRequestRequest.jsonOrThrow(value);
    const roundTripped = updateWhatsAppAccountRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAudioMessageResponse', () => {
    const value = {
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableTypingIndicator: true,
    } as never;
    const wire = updateWhatsAppAccountRequestRequest.jsonOrThrow(value);
    const roundTripped = updateWhatsAppAccountRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableTypingIndicator', () => {
    const value = {
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
    } as never;
    const wire = updateWhatsAppAccountRequestRequest.jsonOrThrow(value);
    const roundTripped = updateWhatsAppAccountRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

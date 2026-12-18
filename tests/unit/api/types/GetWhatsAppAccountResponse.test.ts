import { describe, it, expect } from '@jest/globals';
import {
  getWhatsAppAccountResponse,
  getWhatsAppAccountResponseRequest,
  getWhatsAppAccountResponseResponse,
} from '../../../../src/api/types/GetWhatsAppAccountResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetWhatsAppAccountResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accountType', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignedAgentId', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableMessaging', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAudioMessageResponse', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableTypingIndicator', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isTokenExpired', () => {
    const value = {
      businessAccountId: 'test-value',
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
    } as never;
    const wire = getWhatsAppAccountResponseRequest.jsonOrThrow(value);
    const roundTripped = getWhatsAppAccountResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string businessAccountId', () => {
    const value = {
      businessAccountId: 42,
      phoneNumberId: 'test-value',
      businessAccountName: 'test-value',
      phoneNumberName: 'test-value',
      phoneNumber: 'test-value',
      accountType: 'cloud_api',
      assignedAgentId: 'test-value',
      enableMessaging: true,
      enableAudioMessageResponse: true,
      enableTypingIndicator: true,
      assignedAgentName: 'test-value',
      isTokenExpired: true,
    } as unknown;
    expect(() => getWhatsAppAccountResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

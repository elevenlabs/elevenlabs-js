import { describe, it, expect } from '@jest/globals';
import {
  listWhatsAppAccountsResponse,
  listWhatsAppAccountsResponseRequest,
  listWhatsAppAccountsResponseResponse,
} from '../../../../src/api/types/ListWhatsAppAccountsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListWhatsAppAccountsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      items: [
        {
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
        },
      ],
    } as never;
    const wire = listWhatsAppAccountsResponseRequest.jsonOrThrow(value);
    const roundTripped = listWhatsAppAccountsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

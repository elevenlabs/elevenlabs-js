import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConversationConfigOverrideTurn,
  conversationInitiationClientDataConversationConfigOverrideTurnRequest,
  conversationInitiationClientDataConversationConfigOverrideTurnResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConversationConfigOverrideTurn';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConversationConfigOverrideTurn', () => {
  it('round-trips fully populated', () => {
    const value = {
      softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTurnRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit softTimeoutConfig', () => {
    const value = { noisyEnvironmentMessage: 'test-value' } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTurnRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noisyEnvironmentMessage', () => {
    const value = {
      softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTurnRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTurnResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

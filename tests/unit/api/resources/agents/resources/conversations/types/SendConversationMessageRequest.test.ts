import { describe, it, expect } from '@jest/globals';
import {
  sendConversationMessageRequest,
  sendConversationMessageRequestRequest,
  sendConversationMessageRequestResponse,
} from '../../../../../../../../src/api/resources/agents/resources/conversations/types/SendConversationMessageRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendConversationMessageRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      input: [{ type: 'user_message', content: [{ type: 'text', text: 'test-value' }] }],
      background: true,
    } as never;
    const wire = sendConversationMessageRequestRequest.jsonOrThrow(value);
    const roundTripped = sendConversationMessageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit background', () => {
    const value = {
      input: [{ type: 'user_message', content: [{ type: 'text', text: 'test-value' }] }],
    } as never;
    const wire = sendConversationMessageRequestRequest.jsonOrThrow(value);
    const roundTripped = sendConversationMessageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

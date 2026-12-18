import { describe, it, expect } from '@jest/globals';
import {
  conversationTagResponseModel,
  conversationTagResponseModelRequest,
  conversationTagResponseModelResponse,
} from '../../../../src/api/types/ConversationTagResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationTagResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      tagId: 'test-value',
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      createdAtUnixSecs: 1,
    } as never;
    const wire = conversationTagResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTagResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tagId', () => {
    const value = {
      tagId: 42,
      workspaceId: 'test-value',
      ownerUserId: 'test-value',
      title: 'test-value',
      description: 'test-value',
      createdAtUnixSecs: 1,
    } as unknown;
    expect(() => conversationTagResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});

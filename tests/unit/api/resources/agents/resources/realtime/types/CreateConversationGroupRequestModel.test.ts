import { describe, it, expect } from '@jest/globals';
import {
  createConversationGroupRequestModel,
  createConversationGroupRequestModelRequest,
  createConversationGroupRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/realtime/types/CreateConversationGroupRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateConversationGroupRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = { title: 'test-value', description: 'test-value' } as never;
    const wire = createConversationGroupRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createConversationGroupRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = { title: 'test-value' } as never;
    const wire = createConversationGroupRequestModelRequest.jsonOrThrow(value);
    const roundTripped = createConversationGroupRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = { title: 42, description: 'test-value' } as unknown;
    expect(() => createConversationGroupRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});

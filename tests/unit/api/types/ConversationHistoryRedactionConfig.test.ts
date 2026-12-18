import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryRedactionConfig,
  conversationHistoryRedactionConfigRequest,
  conversationHistoryRedactionConfigResponse,
} from '../../../../src/api/types/ConversationHistoryRedactionConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryRedactionConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      entities: ['name'],
      excludedDataCollectionIds: ['test-value'],
    } as never;
    const wire = conversationHistoryRedactionConfigRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryRedactionConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = { entities: ['name'], excludedDataCollectionIds: ['test-value'] } as never;
    const wire = conversationHistoryRedactionConfigRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryRedactionConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entities', () => {
    const value = { enabled: true, excludedDataCollectionIds: ['test-value'] } as never;
    const wire = conversationHistoryRedactionConfigRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryRedactionConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit excludedDataCollectionIds', () => {
    const value = { enabled: true, entities: ['name'] } as never;
    const wire = conversationHistoryRedactionConfigRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryRedactionConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

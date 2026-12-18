import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseChunkEntry,
  knowledgeBaseChunkEntryRequest,
  knowledgeBaseChunkEntryResponse,
} from '../../../../src/api/types/KnowledgeBaseChunkEntry';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseChunkEntry', () => {
  it('round-trips fully populated', () => {
    const value = {
      documentId: 'test-value',
      content: 'test-value',
      sourceUrl: 'test-value',
    } as never;
    const wire = knowledgeBaseChunkEntryRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseChunkEntryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceUrl', () => {
    const value = { documentId: 'test-value', content: 'test-value' } as never;
    const wire = knowledgeBaseChunkEntryRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseChunkEntryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string documentId', () => {
    const value = { documentId: 42, content: 'test-value', sourceUrl: 'test-value' } as unknown;
    expect(() => knowledgeBaseChunkEntryRequest.jsonOrThrow(value)).toThrow();
  });
});

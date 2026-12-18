import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseDocumentEntry,
  knowledgeBaseDocumentEntryRequest,
  knowledgeBaseDocumentEntryResponse,
} from '../../../../src/api/types/KnowledgeBaseDocumentEntry';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseDocumentEntry', () => {
  it('round-trips fully populated', () => {
    const value = { documentId: 'test-value', content: 'test-value', truncated: true } as never;
    const wire = knowledgeBaseDocumentEntryRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseDocumentEntryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit truncated', () => {
    const value = { documentId: 'test-value', content: 'test-value' } as never;
    const wire = knowledgeBaseDocumentEntryRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseDocumentEntryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string documentId', () => {
    const value = { documentId: 42, content: 'test-value', truncated: true } as unknown;
    expect(() => knowledgeBaseDocumentEntryRequest.jsonOrThrow(value)).toThrow();
  });
});

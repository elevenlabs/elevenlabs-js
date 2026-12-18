import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseRagChunkModel,
  knowledgeBaseRagChunkModelRequest,
  knowledgeBaseRagChunkModelResponse,
} from '../../../../src/api/types/KnowledgeBaseRagChunkModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseRagChunkModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      chunkId: 'test-value',
      documentId: 'test-value',
      content: 'test-value',
    } as never;
    const wire = knowledgeBaseRagChunkModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseRagChunkModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string chunkId', () => {
    const value = { chunkId: 42, documentId: 'test-value', content: 'test-value' } as unknown;
    expect(() => knowledgeBaseRagChunkModelRequest.jsonOrThrow(value)).toThrow();
  });
});

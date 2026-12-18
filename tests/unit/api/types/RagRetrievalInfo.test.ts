import { describe, it, expect } from '@jest/globals';
import {
  ragRetrievalInfo,
  ragRetrievalInfoRequest,
  ragRetrievalInfoResponse,
} from '../../../../src/api/types/RagRetrievalInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RagRetrievalInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
      embeddingModel: 'e5_mistral_7b_instruct',
      retrievalQuery: 'test-value',
      ragLatencySecs: 1,
      usedChunkIds: ['test-value'],
    } as never;
    const wire = ragRetrievalInfoRequest.jsonOrThrow(value);
    const roundTripped = ragRetrievalInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usedChunkIds', () => {
    const value = {
      chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
      embeddingModel: 'e5_mistral_7b_instruct',
      retrievalQuery: 'test-value',
      ragLatencySecs: 1,
    } as never;
    const wire = ragRetrievalInfoRequest.jsonOrThrow(value);
    const roundTripped = ragRetrievalInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string retrievalQuery', () => {
    const value = {
      chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
      embeddingModel: 'e5_mistral_7b_instruct',
      retrievalQuery: 42,
      ragLatencySecs: 1,
      usedChunkIds: ['test-value'],
    } as unknown;
    expect(() => ragRetrievalInfoRequest.jsonOrThrow(value)).toThrow();
  });
});

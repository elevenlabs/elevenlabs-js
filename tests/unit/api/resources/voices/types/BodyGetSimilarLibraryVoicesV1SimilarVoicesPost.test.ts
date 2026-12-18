import { describe, it, expect } from '@jest/globals';
import {
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPost,
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest,
  bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse,
} from '../../../../../../src/api/resources/voices/types/BodyGetSimilarLibraryVoicesV1SimilarVoicesPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyGetSimilarLibraryVoicesV1SimilarVoicesPost', () => {
  it('round-trips fully populated', () => {
    const value = { audioFile: new ArrayBuffer(0), similarityThreshold: 1, topK: 1 } as never;
    const wire = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioFile', () => {
    const value = { similarityThreshold: 1, topK: 1 } as never;
    const wire = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarityThreshold', () => {
    const value = { audioFile: new ArrayBuffer(0), topK: 1 } as never;
    const wire = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit topK', () => {
    const value = { audioFile: new ArrayBuffer(0), similarityThreshold: 1 } as never;
    const wire = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGetSimilarLibraryVoicesV1SimilarVoicesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

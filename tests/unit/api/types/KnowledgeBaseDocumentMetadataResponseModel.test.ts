import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseDocumentMetadataResponseModel,
  knowledgeBaseDocumentMetadataResponseModelRequest,
  knowledgeBaseDocumentMetadataResponseModelResponse,
} from '../../../../src/api/types/KnowledgeBaseDocumentMetadataResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseDocumentMetadataResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 } as never;
    const wire = knowledgeBaseDocumentMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseDocumentMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric createdAtUnixSecs', () => {
    const value = {
      createdAtUnixSecs: 'not-a-number',
      lastUpdatedAtUnixSecs: 1,
      sizeBytes: 1,
    } as unknown;
    expect(() => knowledgeBaseDocumentMetadataResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});

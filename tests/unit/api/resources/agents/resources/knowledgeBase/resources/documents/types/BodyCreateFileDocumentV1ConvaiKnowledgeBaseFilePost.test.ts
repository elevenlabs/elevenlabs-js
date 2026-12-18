import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost,
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest,
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      file: new ArrayBuffer(0),
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = { file: new ArrayBuffer(0), parentFolderId: 'test-value' } as never;
    const wire = bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = { file: new ArrayBuffer(0), name: 'test-value' } as never;
    const wire = bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch,
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchRequest,
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/document/types/BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch', () => {
  it('round-trips fully populated', () => {
    const value = { file: new ArrayBuffer(0) } as never;
    const wire =
      bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});

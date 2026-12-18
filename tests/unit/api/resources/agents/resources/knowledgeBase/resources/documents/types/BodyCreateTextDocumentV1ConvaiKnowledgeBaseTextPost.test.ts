import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost,
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest,
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost', () => {
  it('round-trips fully populated', () => {
    const value = { text: 'test-value', name: 'test-value', parentFolderId: 'test-value' } as never;
    const wire = bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = { text: 'test-value', parentFolderId: 'test-value' } as never;
    const wire = bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = { text: 'test-value', name: 'test-value' } as never;
    const wire = bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { text: 42, name: 'test-value', parentFolderId: 'test-value' } as unknown;
    expect(() =>
      bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});

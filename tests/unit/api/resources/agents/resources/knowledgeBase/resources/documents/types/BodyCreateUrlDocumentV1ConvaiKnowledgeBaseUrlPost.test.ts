import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost,
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest,
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      url: 'test-value',
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      url: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = {
      url: 'test-value',
      name: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAutoSync', () => {
    const value = {
      url: 'test-value',
      name: 'test-value',
      parentFolderId: 'test-value',
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRemove', () => {
    const value = {
      url: 'test-value',
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minimumFrequencyDays', () => {
    const value = {
      url: 'test-value',
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
    } as never;
    const wire = bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = {
      url: 42,
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as unknown;
    expect(() =>
      bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});

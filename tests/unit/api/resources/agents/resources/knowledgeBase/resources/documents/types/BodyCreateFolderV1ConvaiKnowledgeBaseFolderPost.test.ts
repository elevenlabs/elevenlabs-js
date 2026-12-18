import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPost,
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest,
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = {
      name: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAutoSync', () => {
    const value = {
      name: 'test-value',
      parentFolderId: 'test-value',
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRemove', () => {
    const value = {
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minimumFrequencyDays', () => {
    const value = {
      name: 'test-value',
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
    } as never;
    const wire = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as unknown;
    expect(() =>
      bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});

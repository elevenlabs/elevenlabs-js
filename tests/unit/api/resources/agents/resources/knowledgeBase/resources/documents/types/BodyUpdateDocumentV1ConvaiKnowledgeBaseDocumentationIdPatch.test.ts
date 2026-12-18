import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch,
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest,
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
      tightenOnly: true,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      content: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
      tightenOnly: true,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = {
      name: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
      tightenOnly: true,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAutoSync', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      autoRemove: true,
      minimumFrequencyDays: 1,
      tightenOnly: true,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRemove', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      enableAutoSync: true,
      minimumFrequencyDays: 1,
      tightenOnly: true,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minimumFrequencyDays', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      tightenOnly: true,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tightenOnly', () => {
    const value = {
      name: 'test-value',
      content: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

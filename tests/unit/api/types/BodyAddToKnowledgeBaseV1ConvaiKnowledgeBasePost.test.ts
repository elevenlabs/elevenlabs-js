import { describe, it, expect } from '@jest/globals';
import {
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost,
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest,
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse,
} from '../../../../src/api/types/BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost', () => {
  it('round-trips fully populated', () => {
    const value = { name: 'test-value', url: 'test-value', file: 'test-value' } as never;
    const wire = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = { url: 'test-value', file: 'test-value' } as never;
    const wire = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit url', () => {
    const value = { name: 'test-value', file: 'test-value' } as never;
    const wire = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = { name: 'test-value', url: 'test-value' } as never;
    const wire = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest.jsonOrThrow(value);
    const roundTripped = bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  mediaGenerationResponse,
  mediaGenerationResponseRequest,
  mediaGenerationResponseResponse,
} from '../../../../src/api/types/MediaGenerationResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MediaGenerationResponse', () => {
  it('accepts branch: MediaGenerationCompletedResponse', () => {
    const value = {
      id: 'test-value',
      status: 'completed',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
    } as never;
    expect(() =>
      mediaGenerationResponseResponse.parseOrThrow(
        mediaGenerationResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: MediaGenerationFailedResponse', () => {
    const value = {
      id: 'test-value',
      status: 'failed',
      failureReason: 'timeout',
      errorMessage: 'test-value',
    } as never;
    expect(() =>
      mediaGenerationResponseResponse.parseOrThrow(
        mediaGenerationResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: MediaGenerationInProgressResponse', () => {
    const value = { id: 'test-value', status: 'generating' } as never;
    expect(() =>
      mediaGenerationResponseResponse.parseOrThrow(
        mediaGenerationResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: MediaGenerationInProgressResponse', () => {
    const value = { id: 'test-value', status: 'pending' } as never;
    expect(() =>
      mediaGenerationResponseResponse.parseOrThrow(
        mediaGenerationResponseRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

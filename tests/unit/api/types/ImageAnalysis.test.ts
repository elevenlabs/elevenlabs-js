import { describe, it, expect } from '@jest/globals';
import {
  imageAnalysis,
  imageAnalysisRequest,
  imageAnalysisResponse,
} from '../../../../src/api/types/ImageAnalysis';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ImageAnalysis', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'processing',
      data: {
        title: 'test-value',
        description: 'test-value',
        contentType: 'test-value',
        moodAndStyle: 'test-value',
        compositionNotes: 'test-value',
        visibleText: 'test-value',
        subjects: [{ name: 'test-value', description: 'test-value' }],
      },
      updatedAtMs: 1,
    } as never;
    const wire = imageAnalysisRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtMs', () => {
    const value = {
      status: 'processing',
      data: {
        title: 'test-value',
        description: 'test-value',
        contentType: 'test-value',
        moodAndStyle: 'test-value',
        compositionNotes: 'test-value',
        visibleText: 'test-value',
        subjects: [{ name: 'test-value', description: 'test-value' }],
      },
    } as never;
    const wire = imageAnalysisRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

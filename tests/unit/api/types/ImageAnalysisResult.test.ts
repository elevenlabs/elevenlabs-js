import { describe, it, expect } from '@jest/globals';
import {
  imageAnalysisResult,
  imageAnalysisResultRequest,
  imageAnalysisResultResponse,
} from '../../../../src/api/types/ImageAnalysisResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ImageAnalysisResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      moodAndStyle: 'test-value',
      compositionNotes: 'test-value',
      visibleText: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
    } as never;
    const wire = imageAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentType', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      moodAndStyle: 'test-value',
      compositionNotes: 'test-value',
      visibleText: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
    } as never;
    const wire = imageAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit moodAndStyle', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      compositionNotes: 'test-value',
      visibleText: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
    } as never;
    const wire = imageAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit compositionNotes', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      moodAndStyle: 'test-value',
      visibleText: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
    } as never;
    const wire = imageAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibleText', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      moodAndStyle: 'test-value',
      compositionNotes: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
    } as never;
    const wire = imageAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subjects', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      moodAndStyle: 'test-value',
      compositionNotes: 'test-value',
      visibleText: 'test-value',
    } as never;
    const wire = imageAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = imageAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = {
      title: 42,
      description: 'test-value',
      contentType: 'test-value',
      moodAndStyle: 'test-value',
      compositionNotes: 'test-value',
      visibleText: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
    } as unknown;
    expect(() => imageAnalysisResultRequest.jsonOrThrow(value)).toThrow();
  });
});

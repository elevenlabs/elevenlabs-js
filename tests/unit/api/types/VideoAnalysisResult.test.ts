import { describe, it, expect } from '@jest/globals';
import {
  videoAnalysisResult,
  videoAnalysisResultRequest,
  videoAnalysisResultResponse,
} from '../../../../src/api/types/VideoAnalysisResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VideoAnalysisResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      overallPacing: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
      segments: [
        {
          startMs: 1,
          endMs: 1,
          description: 'test-value',
          subjects: ['test-value'],
          shotType: 'test-value',
          cameraMovement: 'test-value',
          transitionIn: 'test-value',
          hasSpeech: true,
          hasMusic: true,
          pacing: 'test-value',
        },
      ],
      keyMoments: [{ timestampMs: 1, type: 'test-value', description: 'test-value' }],
    } as never;
    const wire = videoAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = videoAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentType', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      overallPacing: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
      segments: [
        {
          startMs: 1,
          endMs: 1,
          description: 'test-value',
          subjects: ['test-value'],
          shotType: 'test-value',
          cameraMovement: 'test-value',
          transitionIn: 'test-value',
          hasSpeech: true,
          hasMusic: true,
          pacing: 'test-value',
        },
      ],
      keyMoments: [{ timestampMs: 1, type: 'test-value', description: 'test-value' }],
    } as never;
    const wire = videoAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = videoAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overallPacing', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
      segments: [
        {
          startMs: 1,
          endMs: 1,
          description: 'test-value',
          subjects: ['test-value'],
          shotType: 'test-value',
          cameraMovement: 'test-value',
          transitionIn: 'test-value',
          hasSpeech: true,
          hasMusic: true,
          pacing: 'test-value',
        },
      ],
      keyMoments: [{ timestampMs: 1, type: 'test-value', description: 'test-value' }],
    } as never;
    const wire = videoAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = videoAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subjects', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      overallPacing: 'test-value',
      segments: [
        {
          startMs: 1,
          endMs: 1,
          description: 'test-value',
          subjects: ['test-value'],
          shotType: 'test-value',
          cameraMovement: 'test-value',
          transitionIn: 'test-value',
          hasSpeech: true,
          hasMusic: true,
          pacing: 'test-value',
        },
      ],
      keyMoments: [{ timestampMs: 1, type: 'test-value', description: 'test-value' }],
    } as never;
    const wire = videoAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = videoAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit segments', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      overallPacing: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
      keyMoments: [{ timestampMs: 1, type: 'test-value', description: 'test-value' }],
    } as never;
    const wire = videoAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = videoAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keyMoments', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      contentType: 'test-value',
      overallPacing: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
      segments: [
        {
          startMs: 1,
          endMs: 1,
          description: 'test-value',
          subjects: ['test-value'],
          shotType: 'test-value',
          cameraMovement: 'test-value',
          transitionIn: 'test-value',
          hasSpeech: true,
          hasMusic: true,
          pacing: 'test-value',
        },
      ],
    } as never;
    const wire = videoAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = videoAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = {
      title: 42,
      description: 'test-value',
      contentType: 'test-value',
      overallPacing: 'test-value',
      subjects: [{ name: 'test-value', description: 'test-value' }],
      segments: [
        {
          startMs: 1,
          endMs: 1,
          description: 'test-value',
          subjects: ['test-value'],
          shotType: 'test-value',
          cameraMovement: 'test-value',
          transitionIn: 'test-value',
          hasSpeech: true,
          hasMusic: true,
          pacing: 'test-value',
        },
      ],
      keyMoments: [{ timestampMs: 1, type: 'test-value', description: 'test-value' }],
    } as unknown;
    expect(() => videoAnalysisResultRequest.jsonOrThrow(value)).toThrow();
  });
});

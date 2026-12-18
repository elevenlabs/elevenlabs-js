import { describe, it, expect } from '@jest/globals';
import {
  videoSegment,
  videoSegmentRequest,
  videoSegmentResponse,
} from '../../../../src/api/types/VideoSegment';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VideoSegment', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subjects', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      shotType: 'test-value',
      cameraMovement: 'test-value',
      transitionIn: 'test-value',
      hasSpeech: true,
      hasMusic: true,
      pacing: 'test-value',
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit shotType', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      cameraMovement: 'test-value',
      transitionIn: 'test-value',
      hasSpeech: true,
      hasMusic: true,
      pacing: 'test-value',
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cameraMovement', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      shotType: 'test-value',
      transitionIn: 'test-value',
      hasSpeech: true,
      hasMusic: true,
      pacing: 'test-value',
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transitionIn', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      shotType: 'test-value',
      cameraMovement: 'test-value',
      hasSpeech: true,
      hasMusic: true,
      pacing: 'test-value',
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasSpeech', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      shotType: 'test-value',
      cameraMovement: 'test-value',
      transitionIn: 'test-value',
      hasMusic: true,
      pacing: 'test-value',
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMusic', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      shotType: 'test-value',
      cameraMovement: 'test-value',
      transitionIn: 'test-value',
      hasSpeech: true,
      pacing: 'test-value',
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pacing', () => {
    const value = {
      startMs: 1,
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      shotType: 'test-value',
      cameraMovement: 'test-value',
      transitionIn: 'test-value',
      hasSpeech: true,
      hasMusic: true,
    } as never;
    const wire = videoSegmentRequest.jsonOrThrow(value);
    const roundTripped = videoSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric startMs', () => {
    const value = {
      startMs: 'not-a-number',
      endMs: 1,
      description: 'test-value',
      subjects: ['test-value'],
      shotType: 'test-value',
      cameraMovement: 'test-value',
      transitionIn: 'test-value',
      hasSpeech: true,
      hasMusic: true,
      pacing: 'test-value',
    } as unknown;
    expect(() => videoSegmentRequest.jsonOrThrow(value)).toThrow();
  });
});

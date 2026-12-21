import { describe, it, expect } from '@jest/globals';
import {
  bodyGenerateCompositionPlanV1MusicPlanPost,
  bodyGenerateCompositionPlanV1MusicPlanPostRequest,
  bodyGenerateCompositionPlanV1MusicPlanPostResponse,
} from '../../../../../../../../src/api/resources/music/resources/compositionPlan/types/BodyGenerateCompositionPlanV1MusicPlanPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyGenerateCompositionPlanV1MusicPlanPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      prompt: 'test-value',
      musicLengthMs: 3000,
      sourceCompositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
      modelId: 'music_v1',
    } as never;
    const wire = bodyGenerateCompositionPlanV1MusicPlanPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGenerateCompositionPlanV1MusicPlanPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicLengthMs', () => {
    const value = {
      prompt: 'test-value',
      sourceCompositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
      modelId: 'music_v1',
    } as never;
    const wire = bodyGenerateCompositionPlanV1MusicPlanPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGenerateCompositionPlanV1MusicPlanPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceCompositionPlan', () => {
    const value = { prompt: 'test-value', musicLengthMs: 3000, modelId: 'music_v1' } as never;
    const wire = bodyGenerateCompositionPlanV1MusicPlanPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGenerateCompositionPlanV1MusicPlanPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      prompt: 'test-value',
      musicLengthMs: 3000,
      sourceCompositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
    } as never;
    const wire = bodyGenerateCompositionPlanV1MusicPlanPostRequest.jsonOrThrow(value);
    const roundTripped = bodyGenerateCompositionPlanV1MusicPlanPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      prompt: 42,
      musicLengthMs: 3000,
      sourceCompositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
      modelId: 'music_v1',
    } as unknown;
    expect(() => bodyGenerateCompositionPlanV1MusicPlanPostRequest.jsonOrThrow(value)).toThrow();
  });
});

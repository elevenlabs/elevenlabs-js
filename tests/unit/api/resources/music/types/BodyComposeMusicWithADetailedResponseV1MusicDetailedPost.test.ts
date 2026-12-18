import { describe, it, expect } from '@jest/globals';
import {
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPost,
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest,
  bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse,
} from '../../../../../../src/api/resources/music/types/BodyComposeMusicWithADetailedResponseV1MusicDetailedPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyComposeMusicWithADetailedResponseV1MusicDetailedPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit compositionPlan', () => {
    const value = {
      prompt: 'test-value',
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit musicLengthMs', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forceInstrumental', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit finetuneId', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit finetuneStrength', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit respectSectionsDurations', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit storeForInpainting', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      withTimestamps: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit withTimestamps', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withWaveformVisual: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit withWaveformVisual', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      signWithC2Pa: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit signWithC2Pa', () => {
    const value = {
      prompt: 'test-value',
      compositionPlan: {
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
      musicLengthMs: 3000,
      modelId: 'music_v1',
      seed: 0,
      forceInstrumental: true,
      finetuneId: 'test-value',
      finetuneStrength: 1,
      respectSectionsDurations: true,
      storeForInpainting: true,
      withTimestamps: true,
      withWaveformVisual: true,
    } as never;
    const wire = bodyComposeMusicWithADetailedResponseV1MusicDetailedPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyComposeMusicWithADetailedResponseV1MusicDetailedPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

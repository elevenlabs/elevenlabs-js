import { describe, it, expect } from '@jest/globals';
import {
  bodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan,
  composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanRequest,
  composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanResponse,
} from '../../../../../../src/api/resources/music/types/BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyStreamComposedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlan', () => {
  it('accepts branch: MusicPrompt', () => {
    const value = {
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
    } as never;
    expect(() =>
      composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanResponse.parseOrThrow(
        composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: CompositionPlan', () => {
    const value = {
      chunks: [
        {
          text: 'test-value',
          durationMs: 3000,
          positiveStyles: ['test-value'],
          negativeStyles: ['test-value'],
        },
      ],
    } as never;
    expect(() =>
      composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanResponse.parseOrThrow(
        composedMusicWithADetailedResponseV1MusicDetailedStreamPostCompositionPlanRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  compositionPlanChunksItem,
  compositionPlanChunksItemRequest,
  compositionPlanChunksItemResponse,
} from '../../../../src/api/types/CompositionPlanChunksItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CompositionPlanChunksItem', () => {
  it('accepts branch: GenerationChunkInput', () => {
    const value = {
      text: 'test-value',
      durationMs: 3000,
      positiveStyles: ['test-value'],
      negativeStyles: ['test-value'],
      contextAdherence: 'low',
      conditioningRef: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
      conditionStrength: 'low',
    } as never;
    expect(() =>
      compositionPlanChunksItemResponse.parseOrThrow(
        compositionPlanChunksItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: AudioRefChunk', () => {
    const value = { songId: 'test-value', range: { startMs: 1, endMs: 1 } } as never;
    expect(() =>
      compositionPlanChunksItemResponse.parseOrThrow(
        compositionPlanChunksItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});

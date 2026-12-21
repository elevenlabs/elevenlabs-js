import { describe, it, expect } from '@jest/globals';
import {
  audioEffectsFilterPresetResponseModel,
  audioEffectsFilterPresetResponseModelRequest,
  audioEffectsFilterPresetResponseModelResponse,
} from '../../../../src/api/types/AudioEffectsFilterPresetResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AudioEffectsFilterPresetResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      filterPresetId: 'test-value',
      name: 'test-value',
      description: 'test-value',
    } as never;
    const wire = audioEffectsFilterPresetResponseModelRequest.jsonOrThrow(value);
    const roundTripped = audioEffectsFilterPresetResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string filterPresetId', () => {
    const value = { filterPresetId: 42, name: 'test-value', description: 'test-value' } as unknown;
    expect(() => audioEffectsFilterPresetResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});

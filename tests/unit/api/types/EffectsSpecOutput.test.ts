import { describe, it, expect } from '@jest/globals';
import {
  effectsSpecOutput,
  effectsSpecOutputRequest,
  effectsSpecOutputResponse,
} from '../../../../src/api/types/EffectsSpecOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EffectsSpecOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 0,
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as never;
    const wire = effectsSpecOutputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric distance', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 'not-a-number',
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as unknown;
    expect(() => effectsSpecOutputRequest.jsonOrThrow(value)).toThrow();
  });
});

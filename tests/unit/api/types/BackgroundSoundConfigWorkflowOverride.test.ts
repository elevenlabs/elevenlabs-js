import { describe, it, expect } from '@jest/globals';
import {
  backgroundSoundConfigWorkflowOverride,
  backgroundSoundConfigWorkflowOverrideRequest,
  backgroundSoundConfigWorkflowOverrideResponse,
} from '../../../../src/api/types/BackgroundSoundConfigWorkflowOverride';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BackgroundSoundConfigWorkflowOverride', () => {
  it('round-trips fully populated', () => {
    const value = {
      sourceType: 'preset',
      sourceId: 'office2',
      volume: 1,
      crossfadeLoop: true,
    } as never;
    const wire = backgroundSoundConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = backgroundSoundConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceType', () => {
    const value = { sourceId: 'office2', volume: 1, crossfadeLoop: true } as never;
    const wire = backgroundSoundConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = backgroundSoundConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceId', () => {
    const value = { sourceType: 'preset', volume: 1, crossfadeLoop: true } as never;
    const wire = backgroundSoundConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = backgroundSoundConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit volume', () => {
    const value = { sourceType: 'preset', sourceId: 'office2', crossfadeLoop: true } as never;
    const wire = backgroundSoundConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = backgroundSoundConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit crossfadeLoop', () => {
    const value = { sourceType: 'preset', sourceId: 'office2', volume: 1 } as never;
    const wire = backgroundSoundConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = backgroundSoundConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

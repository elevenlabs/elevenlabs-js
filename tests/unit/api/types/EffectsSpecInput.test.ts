import { describe, it, expect } from '@jest/globals';
import {
  effectsSpecInput,
  effectsSpecInputRequest,
  effectsSpecInputResponse,
} from '../../../../src/api/types/EffectsSpecInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EffectsSpecInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 0,
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filterPresetId', () => {
    const value = {
      distance: 0,
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit distance', () => {
    const value = {
      filterPresetId: 'test-value',
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environmentId', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 0,
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit backgroundNoiseId', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 0,
      environmentId: 'test-value',
      sendLevel: 0,
      pan: -1,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sendLevel', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 0,
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      pan: -1,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pan', () => {
    const value = {
      filterPresetId: 'test-value',
      distance: 0,
      environmentId: 'test-value',
      backgroundNoiseId: 'test-value',
      sendLevel: 0,
    } as never;
    const wire = effectsSpecInputRequest.jsonOrThrow(value);
    const roundTripped = effectsSpecInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

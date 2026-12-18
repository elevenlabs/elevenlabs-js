import { describe, it, expect } from '@jest/globals';
import {
  clipAnimation,
  clipAnimationRequest,
  clipAnimationResponse,
} from '../../../../src/api/types/ClipAnimation';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClipAnimation', () => {
  it('round-trips fully populated', () => {
    const value = {
      enterEffect: 'none',
      enterDurationMs: 1,
      exitEffect: 'none',
      exitDurationMs: 1,
    } as never;
    const wire = clipAnimationRequest.jsonOrThrow(value);
    const roundTripped = clipAnimationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enterEffect', () => {
    const value = { enterDurationMs: 1, exitEffect: 'none', exitDurationMs: 1 } as never;
    const wire = clipAnimationRequest.jsonOrThrow(value);
    const roundTripped = clipAnimationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enterDurationMs', () => {
    const value = { enterEffect: 'none', exitEffect: 'none', exitDurationMs: 1 } as never;
    const wire = clipAnimationRequest.jsonOrThrow(value);
    const roundTripped = clipAnimationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit exitEffect', () => {
    const value = { enterEffect: 'none', enterDurationMs: 1, exitDurationMs: 1 } as never;
    const wire = clipAnimationRequest.jsonOrThrow(value);
    const roundTripped = clipAnimationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit exitDurationMs', () => {
    const value = { enterEffect: 'none', enterDurationMs: 1, exitEffect: 'none' } as never;
    const wire = clipAnimationRequest.jsonOrThrow(value);
    const roundTripped = clipAnimationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

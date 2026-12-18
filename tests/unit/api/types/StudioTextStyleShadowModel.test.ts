import { describe, it, expect } from '@jest/globals';
import {
  studioTextStyleShadowModel,
  studioTextStyleShadowModelRequest,
  studioTextStyleShadowModelResponse,
} from '../../../../src/api/types/StudioTextStyleShadowModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('StudioTextStyleShadowModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      color: 'test-value',
      opacity: 1,
      blur: 1,
      offsetX: 1,
      offsetY: 1,
    } as never;
    const wire = studioTextStyleShadowModelRequest.jsonOrThrow(value);
    const roundTripped = studioTextStyleShadowModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string color', () => {
    const value = {
      enabled: true,
      color: 42,
      opacity: 1,
      blur: 1,
      offsetX: 1,
      offsetY: 1,
    } as unknown;
    expect(() => studioTextStyleShadowModelRequest.jsonOrThrow(value)).toThrow();
  });
});

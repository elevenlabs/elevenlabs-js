import { describe, it, expect } from '@jest/globals';
import {
  veoImageReference,
  veoImageReferenceRequest,
  veoImageReferenceResponse,
} from '../../../../src/api/types/VeoImageReference';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VeoImageReference', () => {
  it('round-trips fully populated', () => {
    const value = {
      image: { type: 'generation', generationId: 'test-value' },
      role: 'subject',
    } as never;
    const wire = veoImageReferenceRequest.jsonOrThrow(value);
    const roundTripped = veoImageReferenceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

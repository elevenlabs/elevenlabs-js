import { describe, it, expect } from '@jest/globals';
import {
  base64FileSource,
  base64FileSourceRequest,
  base64FileSourceResponse,
} from '../../../../src/api/types/Base64FileSource';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Base64FileSource', () => {
  it('round-trips fully populated', () => {
    const value = { filename: 'test-value', mediaType: 'image/png', data: 'test-value' } as never;
    const wire = base64FileSourceRequest.jsonOrThrow(value);
    const roundTripped = base64FileSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string filename', () => {
    const value = { filename: 42, mediaType: 'image/png', data: 'test-value' } as unknown;
    expect(() => base64FileSourceRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  scribeResourceExhaustedError,
  scribeResourceExhaustedErrorRequest,
  scribeResourceExhaustedErrorResponse,
} from '../../../../src/api/types/ScribeResourceExhaustedError';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ScribeResourceExhaustedError', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'resource_exhausted',
      error: 'test-value',
      channelIndex: 1,
    } as never;
    const wire = scribeResourceExhaustedErrorRequest.jsonOrThrow(value);
    const roundTripped = scribeResourceExhaustedErrorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = { messageType: 'resource_exhausted', error: 'test-value' } as never;
    const wire = scribeResourceExhaustedErrorRequest.jsonOrThrow(value);
    const roundTripped = scribeResourceExhaustedErrorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string error', () => {
    const value = { messageType: 'resource_exhausted', error: 42, channelIndex: 1 } as unknown;
    expect(() => scribeResourceExhaustedErrorRequest.jsonOrThrow(value)).toThrow();
  });
});

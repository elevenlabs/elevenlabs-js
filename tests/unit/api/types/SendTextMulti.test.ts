import { describe, it, expect } from '@jest/globals';
import {
  sendTextMulti,
  sendTextMultiRequest,
  sendTextMultiResponse,
} from '../../../../src/api/types/SendTextMulti';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendTextMulti', () => {
  it('round-trips fully populated', () => {
    const value = { text: 'test-value', contextId: 'test-value', flush: true } as never;
    const wire = sendTextMultiRequest.jsonOrThrow(value);
    const roundTripped = sendTextMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contextId', () => {
    const value = { text: 'test-value', flush: true } as never;
    const wire = sendTextMultiRequest.jsonOrThrow(value);
    const roundTripped = sendTextMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit flush', () => {
    const value = { text: 'test-value', contextId: 'test-value' } as never;
    const wire = sendTextMultiRequest.jsonOrThrow(value);
    const roundTripped = sendTextMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { text: 42, contextId: 'test-value', flush: true } as unknown;
    expect(() => sendTextMultiRequest.jsonOrThrow(value)).toThrow();
  });
});

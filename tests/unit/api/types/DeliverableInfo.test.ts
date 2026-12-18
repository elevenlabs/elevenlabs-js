import { describe, it, expect } from '@jest/globals';
import {
  deliverableInfo,
  deliverableInfoRequest,
  deliverableInfoResponse,
} from '../../../../src/api/types/DeliverableInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DeliverableInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      signedUrl: 'test-value',
      contentType: 'test-value',
      name: 'test-value',
      version: 1,
    } as never;
    const wire = deliverableInfoRequest.jsonOrThrow(value);
    const roundTripped = deliverableInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit version', () => {
    const value = {
      signedUrl: 'test-value',
      contentType: 'test-value',
      name: 'test-value',
    } as never;
    const wire = deliverableInfoRequest.jsonOrThrow(value);
    const roundTripped = deliverableInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string signedUrl', () => {
    const value = {
      signedUrl: 42,
      contentType: 'test-value',
      name: 'test-value',
      version: 1,
    } as unknown;
    expect(() => deliverableInfoRequest.jsonOrThrow(value)).toThrow();
  });
});

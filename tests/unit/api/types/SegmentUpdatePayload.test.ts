import { describe, it, expect } from '@jest/globals';
import {
  segmentUpdatePayload,
  segmentUpdatePayloadRequest,
  segmentUpdatePayloadResponse,
} from '../../../../src/api/types/SegmentUpdatePayload';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SegmentUpdatePayload', () => {
  it('round-trips fully populated', () => {
    const value = { startTime: 1, endTime: 1, text: 'test-value' } as never;
    const wire = segmentUpdatePayloadRequest.jsonOrThrow(value);
    const roundTripped = segmentUpdatePayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startTime', () => {
    const value = { endTime: 1, text: 'test-value' } as never;
    const wire = segmentUpdatePayloadRequest.jsonOrThrow(value);
    const roundTripped = segmentUpdatePayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endTime', () => {
    const value = { startTime: 1, text: 'test-value' } as never;
    const wire = segmentUpdatePayloadRequest.jsonOrThrow(value);
    const roundTripped = segmentUpdatePayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = { startTime: 1, endTime: 1 } as never;
    const wire = segmentUpdatePayloadRequest.jsonOrThrow(value);
    const roundTripped = segmentUpdatePayloadResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  reviewResponseModel,
  reviewResponseModelRequest,
  reviewResponseModelResponse,
} from '../../../../src/api/types/ReviewResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReviewResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 1,
      reviewedBy: 'test-value',
      rejectReasons: ['lacks_structure'],
      scoresBreakdown: { key: 1 },
      rejectedDetails: 'test-value',
      explanation: 'test-value',
    } as never;
    const wire = reviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = reviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reviewedBy', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 1,
      rejectReasons: ['lacks_structure'],
      scoresBreakdown: { key: 1 },
      rejectedDetails: 'test-value',
      explanation: 'test-value',
    } as never;
    const wire = reviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = reviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rejectReasons', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 1,
      reviewedBy: 'test-value',
      scoresBreakdown: { key: 1 },
      rejectedDetails: 'test-value',
      explanation: 'test-value',
    } as never;
    const wire = reviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = reviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scoresBreakdown', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 1,
      reviewedBy: 'test-value',
      rejectReasons: ['lacks_structure'],
      rejectedDetails: 'test-value',
      explanation: 'test-value',
    } as never;
    const wire = reviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = reviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rejectedDetails', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 1,
      reviewedBy: 'test-value',
      rejectReasons: ['lacks_structure'],
      scoresBreakdown: { key: 1 },
      explanation: 'test-value',
    } as never;
    const wire = reviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = reviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit explanation', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 1,
      reviewedBy: 'test-value',
      rejectReasons: ['lacks_structure'],
      scoresBreakdown: { key: 1 },
      rejectedDetails: 'test-value',
    } as never;
    const wire = reviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = reviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric reviewedAtUnix', () => {
    const value = {
      reviewStatus: 'approved',
      reviewedAtUnix: 'not-a-number',
      reviewedBy: 'test-value',
      rejectReasons: ['lacks_structure'],
      scoresBreakdown: { key: 1 },
      rejectedDetails: 'test-value',
      explanation: 'test-value',
    } as unknown;
    expect(() => reviewResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});

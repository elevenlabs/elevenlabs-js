import { describe, it, expect } from '@jest/globals';
import { feedback, feedbackRequest, feedbackResponse } from '../../../../src/api/types/Feedback';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Feedback', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'feedback', eventId: 1, score: 'like' } as never;
    const wire = feedbackRequest.jsonOrThrow(value);
    const roundTripped = feedbackResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { eventId: 1, score: 'like' } as never;
    const wire = feedbackRequest.jsonOrThrow(value);
    const roundTripped = feedbackResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit score', () => {
    const value = { type: 'feedback', eventId: 1 } as never;
    const wire = feedbackRequest.jsonOrThrow(value);
    const roundTripped = feedbackResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric eventId', () => {
    const value = { type: 'feedback', eventId: 'not-a-number', score: 'like' } as unknown;
    expect(() => feedbackRequest.jsonOrThrow(value)).toThrow();
  });
});

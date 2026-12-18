import { describe, it, expect } from '@jest/globals';
import {
  ticketSlaPolicyResponse,
  ticketSlaPolicyResponseRequest,
  ticketSlaPolicyResponseResponse,
} from '../../../../src/api/types/TicketSlaPolicyResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketSlaPolicyResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      archived: true,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
    } as never;
    const wire = ticketSlaPolicyResponseRequest.jsonOrThrow(value);
    const roundTripped = ticketSlaPolicyResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
      archived: true,
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
    } as unknown;
    expect(() => ticketSlaPolicyResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

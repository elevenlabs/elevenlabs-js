import { describe, it, expect } from '@jest/globals';
import {
  ticketSlaPolicyTargetOutput,
  ticketSlaPolicyTargetOutputRequest,
  ticketSlaPolicyTargetOutputResponse,
} from '../../../../src/api/types/TicketSlaPolicyTargetOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketSlaPolicyTargetOutput', () => {
  it('round-trips fully populated', () => {
    const value = { metric: 'first_response', priority: 'low', durationSecs: 1 } as never;
    const wire = ticketSlaPolicyTargetOutputRequest.jsonOrThrow(value);
    const roundTripped = ticketSlaPolicyTargetOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric durationSecs', () => {
    const value = {
      metric: 'first_response',
      priority: 'low',
      durationSecs: 'not-a-number',
    } as unknown;
    expect(() => ticketSlaPolicyTargetOutputRequest.jsonOrThrow(value)).toThrow();
  });
});

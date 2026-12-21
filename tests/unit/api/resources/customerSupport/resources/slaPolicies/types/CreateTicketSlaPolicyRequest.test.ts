import { describe, it, expect } from '@jest/globals';
import {
  createTicketSlaPolicyRequest,
  createTicketSlaPolicyRequestRequest,
  createTicketSlaPolicyRequestResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/slaPolicies/types/CreateTicketSlaPolicyRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTicketSlaPolicyRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
    } as never;
    const wire = createTicketSlaPolicyRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketSlaPolicyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      name: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
    } as never;
    const wire = createTicketSlaPolicyRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketSlaPolicyRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      description: 'test-value',
      targets: [{ metric: 'first_response', priority: 'low', durationSecs: 1 }],
    } as unknown;
    expect(() => createTicketSlaPolicyRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

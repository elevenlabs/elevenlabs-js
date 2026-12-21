import { describe, it, expect } from '@jest/globals';
import {
  resellerInvoiceLine,
  resellerInvoiceLineRequest,
  resellerInvoiceLineResponse,
} from '../../../../src/api/types/ResellerInvoiceLine';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerInvoiceLine', () => {
  it('round-trips fully populated', () => {
    const value = {
      kind: 'plan',
      description: 'test-value',
      quantity: 1,
      amountCents: 1,
      periodStartUnix: 1,
      periodEndUnix: 1,
    } as never;
    const wire = resellerInvoiceLineRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoiceLineResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quantity', () => {
    const value = {
      kind: 'plan',
      description: 'test-value',
      amountCents: 1,
      periodStartUnix: 1,
      periodEndUnix: 1,
    } as never;
    const wire = resellerInvoiceLineRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoiceLineResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string description', () => {
    const value = {
      kind: 'plan',
      description: 42,
      quantity: 1,
      amountCents: 1,
      periodStartUnix: 1,
      periodEndUnix: 1,
    } as unknown;
    expect(() => resellerInvoiceLineRequest.jsonOrThrow(value)).toThrow();
  });
});

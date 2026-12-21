import { describe, it, expect } from '@jest/globals';
import {
  invoiceResponse,
  invoiceResponseRequest,
  invoiceResponseResponse,
} from '../../../../src/api/types/InvoiceResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InvoiceResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      amountDueCents: 1,
      subtotalCents: 1,
      taxCents: 1,
      discountPercentOff: 1,
      discountAmountOff: 1,
      discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
      nextPaymentAttemptUnix: 1,
      paymentIntentStatus: 'canceled',
      paymentIntentStatusses: ['canceled'],
    } as never;
    const wire = invoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = invoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit subtotalCents', () => {
    const value = {
      amountDueCents: 1,
      taxCents: 1,
      discountPercentOff: 1,
      discountAmountOff: 1,
      discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
      nextPaymentAttemptUnix: 1,
      paymentIntentStatus: 'canceled',
      paymentIntentStatusses: ['canceled'],
    } as never;
    const wire = invoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = invoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit taxCents', () => {
    const value = {
      amountDueCents: 1,
      subtotalCents: 1,
      discountPercentOff: 1,
      discountAmountOff: 1,
      discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
      nextPaymentAttemptUnix: 1,
      paymentIntentStatus: 'canceled',
      paymentIntentStatusses: ['canceled'],
    } as never;
    const wire = invoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = invoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit discountPercentOff', () => {
    const value = {
      amountDueCents: 1,
      subtotalCents: 1,
      taxCents: 1,
      discountAmountOff: 1,
      discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
      nextPaymentAttemptUnix: 1,
      paymentIntentStatus: 'canceled',
      paymentIntentStatusses: ['canceled'],
    } as never;
    const wire = invoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = invoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit discountAmountOff', () => {
    const value = {
      amountDueCents: 1,
      subtotalCents: 1,
      taxCents: 1,
      discountPercentOff: 1,
      discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
      nextPaymentAttemptUnix: 1,
      paymentIntentStatus: 'canceled',
      paymentIntentStatusses: ['canceled'],
    } as never;
    const wire = invoiceResponseRequest.jsonOrThrow(value);
    const roundTripped = invoiceResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric amountDueCents', () => {
    const value = {
      amountDueCents: 'not-a-number',
      subtotalCents: 1,
      taxCents: 1,
      discountPercentOff: 1,
      discountAmountOff: 1,
      discounts: [{ discountPercentOff: 1, discountAmountOff: 1 }],
      nextPaymentAttemptUnix: 1,
      paymentIntentStatus: 'canceled',
      paymentIntentStatusses: ['canceled'],
    } as unknown;
    expect(() => invoiceResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

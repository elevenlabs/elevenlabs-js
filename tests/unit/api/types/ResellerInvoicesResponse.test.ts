import { describe, it, expect } from '@jest/globals';
import {
  resellerInvoicesResponse,
  resellerInvoicesResponseRequest,
  resellerInvoicesResponseResponse,
} from '../../../../src/api/types/ResellerInvoicesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerInvoicesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      invoices: [
        {
          invoiceId: 'test-value',
          workspaceId: 'test-value',
          workspaceName: 'test-value',
          status: 'paid',
          amountCents: 1,
          currency: 'test-value',
          createdUnix: 1,
          paidUnix: 1,
          payUrl: 'test-value',
          pdfUrl: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = resellerInvoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      invoices: [
        {
          invoiceId: 'test-value',
          workspaceId: 'test-value',
          workspaceName: 'test-value',
          status: 'paid',
          amountCents: 1,
          currency: 'test-value',
          createdUnix: 1,
          paidUnix: 1,
          payUrl: 'test-value',
          pdfUrl: 'test-value',
        },
      ],
      hasMore: true,
    } as never;
    const wire = resellerInvoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      invoices: [
        {
          invoiceId: 'test-value',
          workspaceId: 'test-value',
          workspaceName: 'test-value',
          status: 'paid',
          amountCents: 1,
          currency: 'test-value',
          createdUnix: 1,
          paidUnix: 1,
          payUrl: 'test-value',
          pdfUrl: 'test-value',
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = resellerInvoicesResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoicesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  resellerInvoiceSummary,
  resellerInvoiceSummaryRequest,
  resellerInvoiceSummaryResponse,
} from '../../../../src/api/types/ResellerInvoiceSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerInvoiceSummary', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = resellerInvoiceSummaryRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoiceSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit paidUnix', () => {
    const value = {
      invoiceId: 'test-value',
      workspaceId: 'test-value',
      workspaceName: 'test-value',
      status: 'paid',
      amountCents: 1,
      currency: 'test-value',
      createdUnix: 1,
      payUrl: 'test-value',
      pdfUrl: 'test-value',
    } as never;
    const wire = resellerInvoiceSummaryRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoiceSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit payUrl', () => {
    const value = {
      invoiceId: 'test-value',
      workspaceId: 'test-value',
      workspaceName: 'test-value',
      status: 'paid',
      amountCents: 1,
      currency: 'test-value',
      createdUnix: 1,
      paidUnix: 1,
      pdfUrl: 'test-value',
    } as never;
    const wire = resellerInvoiceSummaryRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoiceSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pdfUrl', () => {
    const value = {
      invoiceId: 'test-value',
      workspaceId: 'test-value',
      workspaceName: 'test-value',
      status: 'paid',
      amountCents: 1,
      currency: 'test-value',
      createdUnix: 1,
      paidUnix: 1,
      payUrl: 'test-value',
    } as never;
    const wire = resellerInvoiceSummaryRequest.jsonOrThrow(value);
    const roundTripped = resellerInvoiceSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string invoiceId', () => {
    const value = {
      invoiceId: 42,
      workspaceId: 'test-value',
      workspaceName: 'test-value',
      status: 'paid',
      amountCents: 1,
      currency: 'test-value',
      createdUnix: 1,
      paidUnix: 1,
      payUrl: 'test-value',
      pdfUrl: 'test-value',
    } as unknown;
    expect(() => resellerInvoiceSummaryRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  orderSummary,
  orderSummaryRequest,
  orderSummaryResponse,
} from '../../../../src/api/types/OrderSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrderSummary', () => {
  it('round-trips fully populated', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      totalAmountUsd: 1,
      sandbox: true,
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderSummaryRequest.jsonOrThrow(value);
    const roundTripped = orderSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalAmountUsd', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      sandbox: true,
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderSummaryRequest.jsonOrThrow(value);
    const roundTripped = orderSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sandbox', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      totalAmountUsd: 1,
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderSummaryRequest.jsonOrThrow(value);
    const roundTripped = orderSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit submittedAt', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      totalAmountUsd: 1,
      sandbox: true,
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderSummaryRequest.jsonOrThrow(value);
    const roundTripped = orderSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAt', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      totalAmountUsd: 1,
      sandbox: true,
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderSummaryRequest.jsonOrThrow(value);
    const roundTripped = orderSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cancelReason', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      totalAmountUsd: 1,
      sandbox: true,
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = orderSummaryRequest.jsonOrThrow(value);
    const roundTripped = orderSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string orderId', () => {
    const value = {
      orderId: 42,
      name: 'test-value',
      state: 'open',
      totalAmountUsd: 1,
      sandbox: true,
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as unknown;
    expect(() => orderSummaryRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  orderResponse,
  orderResponseRequest,
  orderResponseResponse,
} from '../../../../src/api/types/OrderResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrderResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalAmountUsd', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sandbox', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit submittedAt', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit paidAt', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit acceptedAt', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completedAt', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cancelReason', () => {
    const value = {
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = orderResponseRequest.jsonOrThrow(value);
    const roundTripped = orderResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string orderId', () => {
    const value = {
      orderId: 42,
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
    } as unknown;
    expect(() => orderResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

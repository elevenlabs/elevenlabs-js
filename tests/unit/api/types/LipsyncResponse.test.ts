import { describe, it, expect } from '@jest/globals';
import {
  lipsyncResponse,
  lipsyncResponseRequest,
  lipsyncResponseResponse,
} from '../../../../src/api/types/LipsyncResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LipsyncResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reference', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationS', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputs', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completedAt', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expiresAt', () => {
    const value = {
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = lipsyncResponseRequest.jsonOrThrow(value);
    const roundTripped = lipsyncResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string lipsyncId', () => {
    const value = {
      lipsyncId: 42,
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
    } as unknown;
    expect(() => lipsyncResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

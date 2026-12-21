import { describe, it, expect } from '@jest/globals';
import {
  bytedanceSeedream5LiteRequest,
  bytedanceSeedream5LiteRequestRequest,
  bytedanceSeedream5LiteRequestResponse,
} from '../../../../src/api/types/BytedanceSeedream5LiteRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BytedanceSeedream5LiteRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      seed: 1,
      resolution: '2K',
    } as never;
    const wire = bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedream5LiteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      seed: 1,
      resolution: '2K',
    } as never;
    const wire = bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedream5LiteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit images', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      seed: 1,
      resolution: '2K',
    } as never;
    const wire = bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedream5LiteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aspectRatio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      seed: 1,
      resolution: '2K',
    } as never;
    const wire = bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedream5LiteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit seed', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '2K',
    } as never;
    const wire = bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedream5LiteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resolution', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      seed: 1,
    } as never;
    const wire = bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value);
    const roundTripped = bytedanceSeedream5LiteRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 42,
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      seed: 1,
      resolution: '2K',
    } as unknown;
    expect(() => bytedanceSeedream5LiteRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

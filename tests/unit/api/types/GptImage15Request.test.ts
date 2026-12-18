import { describe, it, expect } from '@jest/globals';
import {
  gptImage15Request,
  gptImage15RequestRequest,
  gptImage15RequestResponse,
} from '../../../../src/api/types/GptImage15Request';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GptImage15Request', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit images', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mask', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quality', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      background: 'transparent',
      aspectRatio: '1:1',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit background', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: '1:1',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aspectRatio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
    } as never;
    const wire = gptImage15RequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage15RequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 42,
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      background: 'transparent',
      aspectRatio: '1:1',
    } as unknown;
    expect(() => gptImage15RequestRequest.jsonOrThrow(value)).toThrow();
  });
});

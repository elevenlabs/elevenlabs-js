import { describe, it, expect } from '@jest/globals';
import {
  gptImage25SunburstRequest,
  gptImage25SunburstRequestRequest,
  gptImage25SunburstRequestResponse,
} from '../../../../src/api/types/GptImage25SunburstRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GptImage25SunburstRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit images', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mask', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quality', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aspectRatio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      resolution: '1K',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resolution', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      background: 'transparent',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit background', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    const wire = gptImage25SunburstRequestRequest.jsonOrThrow(value);
    const roundTripped = gptImage25SunburstRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 42,
      images: [{ type: 'generation', generationId: 'test-value' }],
      mask: { type: 'generation', generationId: 'test-value' },
      quality: 'low',
      aspectRatio: 'auto',
      resolution: '1K',
      background: 'transparent',
    } as unknown;
    expect(() => gptImage25SunburstRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

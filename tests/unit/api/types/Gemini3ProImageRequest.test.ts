import { describe, it, expect } from '@jest/globals';
import {
  gemini3ProImageRequest,
  gemini3ProImageRequestRequest,
  gemini3ProImageRequestResponse,
} from '../../../../src/api/types/Gemini3ProImageRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Gemini3ProImageRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    const wire = gemini3ProImageRequestRequest.jsonOrThrow(value);
    const roundTripped = gemini3ProImageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhook', () => {
    const value = {
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    const wire = gemini3ProImageRequestRequest.jsonOrThrow(value);
    const roundTripped = gemini3ProImageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit images', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      aspectRatio: 'auto',
      resolution: '1K',
    } as never;
    const wire = gemini3ProImageRequestRequest.jsonOrThrow(value);
    const roundTripped = gemini3ProImageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aspectRatio', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      resolution: '1K',
    } as never;
    const wire = gemini3ProImageRequestRequest.jsonOrThrow(value);
    const roundTripped = gemini3ProImageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit resolution', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 'test-value',
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
    } as never;
    const wire = gemini3ProImageRequestRequest.jsonOrThrow(value);
    const roundTripped = gemini3ProImageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string prompt', () => {
    const value = {
      webhook: { type: 'all' },
      prompt: 42,
      images: [{ type: 'generation', generationId: 'test-value' }],
      aspectRatio: 'auto',
      resolution: '1K',
    } as unknown;
    expect(() => gemini3ProImageRequestRequest.jsonOrThrow(value)).toThrow();
  });
});

import { describe, it, expect } from '@jest/globals';
import {
  generationChunkOutput,
  generationChunkOutputRequest,
  generationChunkOutputResponse,
} from '../../../../src/api/types/GenerationChunkOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GenerationChunkOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      durationMs: 3000,
      positiveStyles: ['test-value'],
      negativeStyles: ['test-value'],
      contextAdherence: 'low',
      conditioningRef: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
      conditionStrength: 'low',
    } as never;
    const wire = generationChunkOutputRequest.jsonOrThrow(value);
    const roundTripped = generationChunkOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit negativeStyles', () => {
    const value = {
      text: 'test-value',
      durationMs: 3000,
      positiveStyles: ['test-value'],
      contextAdherence: 'low',
      conditioningRef: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
      conditionStrength: 'low',
    } as never;
    const wire = generationChunkOutputRequest.jsonOrThrow(value);
    const roundTripped = generationChunkOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contextAdherence', () => {
    const value = {
      text: 'test-value',
      durationMs: 3000,
      positiveStyles: ['test-value'],
      negativeStyles: ['test-value'],
      conditioningRef: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
      conditionStrength: 'low',
    } as never;
    const wire = generationChunkOutputRequest.jsonOrThrow(value);
    const roundTripped = generationChunkOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conditioningRef', () => {
    const value = {
      text: 'test-value',
      durationMs: 3000,
      positiveStyles: ['test-value'],
      negativeStyles: ['test-value'],
      contextAdherence: 'low',
      conditionStrength: 'low',
    } as never;
    const wire = generationChunkOutputRequest.jsonOrThrow(value);
    const roundTripped = generationChunkOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conditionStrength', () => {
    const value = {
      text: 'test-value',
      durationMs: 3000,
      positiveStyles: ['test-value'],
      negativeStyles: ['test-value'],
      contextAdherence: 'low',
      conditioningRef: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
    } as never;
    const wire = generationChunkOutputRequest.jsonOrThrow(value);
    const roundTripped = generationChunkOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      text: 42,
      durationMs: 3000,
      positiveStyles: ['test-value'],
      negativeStyles: ['test-value'],
      contextAdherence: 'low',
      conditioningRef: { songId: 'test-value', range: { startMs: 1, endMs: 1 } },
      conditionStrength: 'low',
    } as unknown;
    expect(() => generationChunkOutputRequest.jsonOrThrow(value)).toThrow();
  });
});

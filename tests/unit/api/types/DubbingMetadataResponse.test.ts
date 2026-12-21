import { describe, it, expect } from '@jest/globals';
import {
  dubbingMetadataResponse,
  dubbingMetadataResponseRequest,
  dubbingMetadataResponseResponse,
} from '../../../../src/api/types/DubbingMetadataResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingMetadataResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      dubbingId: 'test-value',
      name: 'test-value',
      status: 'test-value',
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      editable: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      mediaMetadata: { contentType: 'test-value', duration: 1 },
      error: 'test-value',
    } as never;
    const wire = dubbingMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit editable', () => {
    const value = {
      dubbingId: 'test-value',
      name: 'test-value',
      status: 'test-value',
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      mediaMetadata: { contentType: 'test-value', duration: 1 },
      error: 'test-value',
    } as never;
    const wire = dubbingMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mediaMetadata', () => {
    const value = {
      dubbingId: 'test-value',
      name: 'test-value',
      status: 'test-value',
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      editable: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      error: 'test-value',
    } as never;
    const wire = dubbingMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      dubbingId: 'test-value',
      name: 'test-value',
      status: 'test-value',
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      editable: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      mediaMetadata: { contentType: 'test-value', duration: 1 },
    } as never;
    const wire = dubbingMetadataResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingMetadataResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string dubbingId', () => {
    const value = {
      dubbingId: 42,
      name: 'test-value',
      status: 'test-value',
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      editable: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      mediaMetadata: { contentType: 'test-value', duration: 1 },
      error: 'test-value',
    } as unknown;
    expect(() => dubbingMetadataResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

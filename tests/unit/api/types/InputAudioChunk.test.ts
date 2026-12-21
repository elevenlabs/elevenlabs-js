import { describe, it, expect } from '@jest/globals';
import {
  inputAudioChunk,
  inputAudioChunkRequest,
  inputAudioChunkResponse,
} from '../../../../src/api/types/InputAudioChunk';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InputAudioChunk', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'test-value',
      audioBase64: 'test-value',
      commit: true,
      previousText: 'test-value',
      keytermLibrary: ['test-value'],
    } as never;
    const wire = inputAudioChunkRequest.jsonOrThrow(value);
    const roundTripped = inputAudioChunkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = {
      audioBase64: 'test-value',
      commit: true,
      previousText: 'test-value',
      keytermLibrary: ['test-value'],
    } as never;
    const wire = inputAudioChunkRequest.jsonOrThrow(value);
    const roundTripped = inputAudioChunkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit commit', () => {
    const value = {
      messageType: 'test-value',
      audioBase64: 'test-value',
      previousText: 'test-value',
      keytermLibrary: ['test-value'],
    } as never;
    const wire = inputAudioChunkRequest.jsonOrThrow(value);
    const roundTripped = inputAudioChunkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousText', () => {
    const value = {
      messageType: 'test-value',
      audioBase64: 'test-value',
      commit: true,
      keytermLibrary: ['test-value'],
    } as never;
    const wire = inputAudioChunkRequest.jsonOrThrow(value);
    const roundTripped = inputAudioChunkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keytermLibrary', () => {
    const value = {
      messageType: 'test-value',
      audioBase64: 'test-value',
      commit: true,
      previousText: 'test-value',
    } as never;
    const wire = inputAudioChunkRequest.jsonOrThrow(value);
    const roundTripped = inputAudioChunkResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string audioBase64', () => {
    const value = {
      messageType: 'test-value',
      audioBase64: 42,
      commit: true,
      previousText: 'test-value',
      keytermLibrary: ['test-value'],
    } as unknown;
    expect(() => inputAudioChunkRequest.jsonOrThrow(value)).toThrow();
  });
});

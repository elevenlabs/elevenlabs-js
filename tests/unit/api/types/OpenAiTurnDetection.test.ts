import { describe, it, expect } from '@jest/globals';
import {
  openAiTurnDetection,
  openAiTurnDetectionRequest,
  openAiTurnDetectionResponse,
} from '../../../../src/api/types/OpenAiTurnDetection';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiTurnDetection', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit eagerness', () => {
    const value = {
      type: 'semantic_vad',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createResponse', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptResponse', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit threshold', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prefixPaddingMs', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      silenceDurationMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit silenceDurationMs', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      turnTimeout: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnTimeout', () => {
    const value = {
      type: 'semantic_vad',
      eagerness: 'low',
      createResponse: true,
      interruptResponse: true,
      threshold: 1,
      prefixPaddingMs: 1,
      silenceDurationMs: 1,
    } as never;
    const wire = openAiTurnDetectionRequest.jsonOrThrow(value);
    const roundTripped = openAiTurnDetectionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from '@jest/globals';
import { sendText, sendTextRequest, sendTextResponse } from '../../../../src/api/types/SendText';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendText', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: 'test-value',
      tryTriggerGeneration: true,
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      flush: true,
    } as never;
    const wire = sendTextRequest.jsonOrThrow(value);
    const roundTripped = sendTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tryTriggerGeneration', () => {
    const value = {
      text: 'test-value',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      flush: true,
    } as never;
    const wire = sendTextRequest.jsonOrThrow(value);
    const roundTripped = sendTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      text: 'test-value',
      tryTriggerGeneration: true,
      generationConfig: { chunkLengthSchedule: [1] },
      flush: true,
    } as never;
    const wire = sendTextRequest.jsonOrThrow(value);
    const roundTripped = sendTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generationConfig', () => {
    const value = {
      text: 'test-value',
      tryTriggerGeneration: true,
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      flush: true,
    } as never;
    const wire = sendTextRequest.jsonOrThrow(value);
    const roundTripped = sendTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit flush', () => {
    const value = {
      text: 'test-value',
      tryTriggerGeneration: true,
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
    } as never;
    const wire = sendTextRequest.jsonOrThrow(value);
    const roundTripped = sendTextResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = {
      text: 42,
      tryTriggerGeneration: true,
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      flush: true,
    } as unknown;
    expect(() => sendTextRequest.jsonOrThrow(value)).toThrow();
  });
});

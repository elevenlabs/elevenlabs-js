import { describe, it, expect } from '@jest/globals';
import {
  initializeConnectionMulti,
  initializeConnectionMultiRequest,
  initializeConnectionMultiResponse,
} from '../../../../src/api/types/InitializeConnectionMulti';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InitializeConnectionMulti', () => {
  it('round-trips fully populated', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      xiApiKey: 'test-value',
      authorization: 'test-value',
      contextId: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      text: ' ',
      generationConfig: { chunkLengthSchedule: [1] },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      xiApiKey: 'test-value',
      authorization: 'test-value',
      contextId: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generationConfig', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      xiApiKey: 'test-value',
      authorization: 'test-value',
      contextId: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      xiApiKey: 'test-value',
      authorization: 'test-value',
      contextId: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit xiApiKey', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      authorization: 'test-value',
      contextId: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authorization', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      xiApiKey: 'test-value',
      contextId: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contextId', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      xiApiKey: 'test-value',
      authorization: 'test-value',
    } as never;
    const wire = initializeConnectionMultiRequest.jsonOrThrow(value);
    const roundTripped = initializeConnectionMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

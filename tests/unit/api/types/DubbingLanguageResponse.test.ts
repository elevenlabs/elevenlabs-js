import { describe, it, expect } from '@jest/globals';
import {
  dubbingLanguageResponse,
  dubbingLanguageResponseRequest,
  dubbingLanguageResponseResponse,
} from '../../../../src/api/types/DubbingLanguageResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingLanguageResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputs', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputRevision', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit warnings', () => {
    const value = {
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingLanguageResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingLanguageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string languageId', () => {
    const value = {
      languageId: 42,
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as unknown;
    expect(() => dubbingLanguageResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

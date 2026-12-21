import { describe, it, expect } from '@jest/globals';
import {
  dubbingProjectResponse,
  dubbingProjectResponseRequest,
  dubbingProjectResponseResponse,
} from '../../../../src/api/types/DubbingProjectResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingProjectResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reference', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceLanguage', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit media', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageIds', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhookIds', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit warnings', () => {
    const value = {
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as never;
    const wire = dubbingProjectResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string projectId', () => {
    const value = {
      projectId: 42,
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    } as unknown;
    expect(() => dubbingProjectResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

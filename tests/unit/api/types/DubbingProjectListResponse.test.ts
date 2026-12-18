import { describe, it, expect } from '@jest/globals';
import {
  dubbingProjectListResponse,
  dubbingProjectListResponseRequest,
  dubbingProjectListResponseResponse,
} from '../../../../src/api/types/DubbingProjectListResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingProjectListResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      projects: [
        {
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
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = dubbingProjectListResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectListResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      projects: [
        {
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
        },
      ],
    } as never;
    const wire = dubbingProjectListResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingProjectListResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

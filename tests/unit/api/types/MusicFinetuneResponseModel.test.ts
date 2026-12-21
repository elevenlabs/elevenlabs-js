import { describe, it, expect } from '@jest/globals';
import {
  musicFinetuneResponseModel,
  musicFinetuneResponseModelRequest,
  musicFinetuneResponseModelResponse,
} from '../../../../src/api/types/MusicFinetuneResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MusicFinetuneResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    } as never;
    const wire = musicFinetuneResponseModelRequest.jsonOrThrow(value);
    const roundTripped = musicFinetuneResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit primaryGenre', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    } as never;
    const wire = musicFinetuneResponseModelRequest.jsonOrThrow(value);
    const roundTripped = musicFinetuneResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failureReason', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
    } as never;
    const wire = musicFinetuneResponseModelRequest.jsonOrThrow(value);
    const roundTripped = musicFinetuneResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      tags: ['test-value'],
      primaryGenre: 'test-value',
      modelId: 'test-value',
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      visibility: 'private',
      createdBy: 'self',
      status: 'pending',
      trainingProgress: 1,
      failureReason: 'audio_processing_failed',
    } as unknown;
    expect(() => musicFinetuneResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});

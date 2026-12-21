import { describe, it, expect } from '@jest/globals';
import {
  referenceVideo,
  referenceVideoRequest,
  referenceVideoResponse,
} from '../../../../src/api/types/ReferenceVideo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReferenceVideo', () => {
  it('round-trips fully populated', () => {
    const value = {
      generationId: 'test-value',
      contentAssetId: 'test-value',
      templateNodeId: 'test-value',
      studioClip: {
        projectId: 'test-value',
        chapterId: 'test-value',
        clipType: 'video',
        clipId: 'test-value',
        blockId: 'test-value',
        previewUrl: 'test-value',
      },
    } as never;
    const wire = referenceVideoRequest.jsonOrThrow(value);
    const roundTripped = referenceVideoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit generationId', () => {
    const value = {
      contentAssetId: 'test-value',
      templateNodeId: 'test-value',
      studioClip: {
        projectId: 'test-value',
        chapterId: 'test-value',
        clipType: 'video',
        clipId: 'test-value',
        blockId: 'test-value',
        previewUrl: 'test-value',
      },
    } as never;
    const wire = referenceVideoRequest.jsonOrThrow(value);
    const roundTripped = referenceVideoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentAssetId', () => {
    const value = {
      generationId: 'test-value',
      templateNodeId: 'test-value',
      studioClip: {
        projectId: 'test-value',
        chapterId: 'test-value',
        clipType: 'video',
        clipId: 'test-value',
        blockId: 'test-value',
        previewUrl: 'test-value',
      },
    } as never;
    const wire = referenceVideoRequest.jsonOrThrow(value);
    const roundTripped = referenceVideoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit templateNodeId', () => {
    const value = {
      generationId: 'test-value',
      contentAssetId: 'test-value',
      studioClip: {
        projectId: 'test-value',
        chapterId: 'test-value',
        clipType: 'video',
        clipId: 'test-value',
        blockId: 'test-value',
        previewUrl: 'test-value',
      },
    } as never;
    const wire = referenceVideoRequest.jsonOrThrow(value);
    const roundTripped = referenceVideoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit studioClip', () => {
    const value = {
      generationId: 'test-value',
      contentAssetId: 'test-value',
      templateNodeId: 'test-value',
    } as never;
    const wire = referenceVideoRequest.jsonOrThrow(value);
    const roundTripped = referenceVideoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

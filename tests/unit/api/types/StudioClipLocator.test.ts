import { describe, it, expect } from '@jest/globals';
import {
  studioClipLocator,
  studioClipLocatorRequest,
  studioClipLocatorResponse,
} from '../../../../src/api/types/StudioClipLocator';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('StudioClipLocator', () => {
  it('round-trips fully populated', () => {
    const value = {
      projectId: 'test-value',
      chapterId: 'test-value',
      clipType: 'video',
      clipId: 'test-value',
      blockId: 'test-value',
      previewUrl: 'test-value',
    } as never;
    const wire = studioClipLocatorRequest.jsonOrThrow(value);
    const roundTripped = studioClipLocatorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit blockId', () => {
    const value = {
      projectId: 'test-value',
      chapterId: 'test-value',
      clipType: 'video',
      clipId: 'test-value',
      previewUrl: 'test-value',
    } as never;
    const wire = studioClipLocatorRequest.jsonOrThrow(value);
    const roundTripped = studioClipLocatorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previewUrl', () => {
    const value = {
      projectId: 'test-value',
      chapterId: 'test-value',
      clipType: 'video',
      clipId: 'test-value',
      blockId: 'test-value',
    } as never;
    const wire = studioClipLocatorRequest.jsonOrThrow(value);
    const roundTripped = studioClipLocatorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string projectId', () => {
    const value = {
      projectId: 42,
      chapterId: 'test-value',
      clipType: 'video',
      clipId: 'test-value',
      blockId: 'test-value',
      previewUrl: 'test-value',
    } as unknown;
    expect(() => studioClipLocatorRequest.jsonOrThrow(value)).toThrow();
  });
});

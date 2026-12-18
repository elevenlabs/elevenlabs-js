import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateLipsyncJobV1LipsyncPost,
  bodyCreateLipsyncJobV1LipsyncPostRequest,
  bodyCreateLipsyncJobV1LipsyncPostResponse,
} from '../../../../../../src/api/resources/lipsync/types/BodyCreateLipsyncJobV1LipsyncPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateLipsyncJobV1LipsyncPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      videoFile: new ArrayBuffer(0),
      videoUrl: 'test-value',
      audioFile: new ArrayBuffer(0),
      audioUrl: 'test-value',
      modelId: 'eleven_lipsync_v1',
      reference: 'test-value',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit videoFile', () => {
    const value = {
      videoUrl: 'test-value',
      audioFile: new ArrayBuffer(0),
      audioUrl: 'test-value',
      modelId: 'eleven_lipsync_v1',
      reference: 'test-value',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit videoUrl', () => {
    const value = {
      videoFile: new ArrayBuffer(0),
      audioFile: new ArrayBuffer(0),
      audioUrl: 'test-value',
      modelId: 'eleven_lipsync_v1',
      reference: 'test-value',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioFile', () => {
    const value = {
      videoFile: new ArrayBuffer(0),
      videoUrl: 'test-value',
      audioUrl: 'test-value',
      modelId: 'eleven_lipsync_v1',
      reference: 'test-value',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioUrl', () => {
    const value = {
      videoFile: new ArrayBuffer(0),
      videoUrl: 'test-value',
      audioFile: new ArrayBuffer(0),
      modelId: 'eleven_lipsync_v1',
      reference: 'test-value',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      videoFile: new ArrayBuffer(0),
      videoUrl: 'test-value',
      audioFile: new ArrayBuffer(0),
      audioUrl: 'test-value',
      reference: 'test-value',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reference', () => {
    const value = {
      videoFile: new ArrayBuffer(0),
      videoUrl: 'test-value',
      audioFile: new ArrayBuffer(0),
      audioUrl: 'test-value',
      modelId: 'eleven_lipsync_v1',
    } as never;
    const wire = bodyCreateLipsyncJobV1LipsyncPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreateLipsyncJobV1LipsyncPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

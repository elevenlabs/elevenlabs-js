import { describe, it, expect } from '@jest/globals';
import {
  bodyDubAVideoOrAnAudioFileV1DubbingPost,
  bodyDubAVideoOrAnAudioFileV1DubbingPostRequest,
  bodyDubAVideoOrAnAudioFileV1DubbingPostResponse,
} from '../../../../../../src/api/resources/dubbing/types/BodyDubAVideoOrAnAudioFileV1DubbingPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyDubAVideoOrAnAudioFileV1DubbingPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = {
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit csvFile', () => {
    const value = {
      file: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit foregroundAudioFile', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit backgroundAudioFile', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceUrl', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceLang', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetAccent', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit numSpeakers', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit watermark', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit startTime', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endTime', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit highestResolution', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dropBackgroundAudio', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useProfanityFilter', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dubbingStudio', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableVoiceCloning', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      mode: 'automatic',
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mode', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      csvFps: 1,
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit csvFps', () => {
    const value = {
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
    } as never;
    const wire = bodyDubAVideoOrAnAudioFileV1DubbingPostRequest.jsonOrThrow(value);
    const roundTripped = bodyDubAVideoOrAnAudioFileV1DubbingPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

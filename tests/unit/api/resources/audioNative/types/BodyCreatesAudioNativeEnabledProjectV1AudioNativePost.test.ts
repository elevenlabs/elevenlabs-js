import { describe, it, expect } from '@jest/globals';
import {
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePost,
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest,
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse,
} from '../../../../../../src/api/resources/audioNative/types/BodyCreatesAudioNativeEnabledProjectV1AudioNativePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreatesAudioNativeEnabledProjectV1AudioNativePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit image', () => {
    const value = {
      name: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit author', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit small', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit textColor', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit backgroundColor', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sessionization', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoConvert', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyTextNormalization', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      pronunciationDictionaryLocators: ['test-value'],
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      name: 'test-value',
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      image: 'test-value',
      author: 'test-value',
      title: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      voiceId: 'test-value',
      modelId: 'test-value',
      file: new ArrayBuffer(0),
      autoConvert: true,
      applyTextNormalization: 'auto',
      pronunciationDictionaryLocators: ['test-value'],
    } as unknown;
    expect(() =>
      bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});

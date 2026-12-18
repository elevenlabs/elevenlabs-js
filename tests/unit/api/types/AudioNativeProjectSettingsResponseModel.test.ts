import { describe, it, expect } from '@jest/globals';
import {
  audioNativeProjectSettingsResponseModel,
  audioNativeProjectSettingsResponseModelRequest,
  audioNativeProjectSettingsResponseModelResponse,
} from '../../../../src/api/types/AudioNativeProjectSettingsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AudioNativeProjectSettingsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      image: 'test-value',
      author: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      audioPath: 'test-value',
      audioUrl: 'test-value',
      status: 'processing',
    } as never;
    const wire = audioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = audioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioPath', () => {
    const value = {
      title: 'test-value',
      image: 'test-value',
      author: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      audioUrl: 'test-value',
      status: 'processing',
    } as never;
    const wire = audioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = audioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioUrl', () => {
    const value = {
      title: 'test-value',
      image: 'test-value',
      author: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      audioPath: 'test-value',
      status: 'processing',
    } as never;
    const wire = audioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = audioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      title: 'test-value',
      image: 'test-value',
      author: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      audioPath: 'test-value',
      audioUrl: 'test-value',
    } as never;
    const wire = audioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = audioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = {
      title: 42,
      image: 'test-value',
      author: 'test-value',
      small: true,
      textColor: 'test-value',
      backgroundColor: 'test-value',
      sessionization: 1,
      audioPath: 'test-value',
      audioUrl: 'test-value',
      status: 'processing',
    } as unknown;
    expect(() => audioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});

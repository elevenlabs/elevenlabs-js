import { describe, it, expect } from '@jest/globals';
import {
  getAudioNativeProjectSettingsResponseModel,
  getAudioNativeProjectSettingsResponseModelRequest,
  getAudioNativeProjectSettingsResponseModelResponse,
} from '../../../../src/api/types/GetAudioNativeProjectSettingsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAudioNativeProjectSettingsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      snapshotId: 'test-value',
      settings: {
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
      },
    } as never;
    const wire = getAudioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAudioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit snapshotId', () => {
    const value = {
      enabled: true,
      settings: {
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
      },
    } as never;
    const wire = getAudioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAudioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit settings', () => {
    const value = { enabled: true, snapshotId: 'test-value' } as never;
    const wire = getAudioNativeProjectSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAudioNativeProjectSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

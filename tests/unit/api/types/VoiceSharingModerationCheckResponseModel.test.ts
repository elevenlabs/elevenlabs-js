import { describe, it, expect } from '@jest/globals';
import {
  voiceSharingModerationCheckResponseModel,
  voiceSharingModerationCheckResponseModelRequest,
  voiceSharingModerationCheckResponseModelResponse,
} from '../../../../src/api/types/VoiceSharingModerationCheckResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceSharingModerationCheckResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dateCheckedUnix', () => {
    const value = {
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nameValue', () => {
    const value = {
      dateCheckedUnix: 1,
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nameCheck', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit descriptionValue', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit descriptionCheck', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sampleIds', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleChecks: [1],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sampleChecks', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      captchaIds: ['test-value'],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit captchaIds', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaChecks: [1],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit captchaChecks', () => {
    const value = {
      dateCheckedUnix: 1,
      nameValue: 'test-value',
      nameCheck: true,
      descriptionValue: 'test-value',
      descriptionCheck: true,
      sampleIds: ['test-value'],
      sampleChecks: [1],
      captchaIds: ['test-value'],
    } as never;
    const wire = voiceSharingModerationCheckResponseModelRequest.jsonOrThrow(value);
    const roundTripped = voiceSharingModerationCheckResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

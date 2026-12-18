import { describe, it, expect } from '@jest/globals';
import {
  leadDetailResponse,
  leadDetailResponseRequest,
  leadDetailResponseResponse,
} from '../../../../src/api/types/LeadDetailResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LeadDetailResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      leadId: 'test-value',
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      phoneNumbersIndex: 1,
      timezoneOverride: 'test-value',
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as never;
    const wire = leadDetailResponseRequest.jsonOrThrow(value);
    const roundTripped = leadDetailResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumbers', () => {
    const value = {
      leadId: 'test-value',
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbersIndex: 1,
      timezoneOverride: 'test-value',
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as never;
    const wire = leadDetailResponseRequest.jsonOrThrow(value);
    const roundTripped = leadDetailResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timezoneOverride', () => {
    const value = {
      leadId: 'test-value',
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      phoneNumbersIndex: 1,
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as never;
    const wire = leadDetailResponseRequest.jsonOrThrow(value);
    const roundTripped = leadDetailResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delivery', () => {
    const value = {
      leadId: 'test-value',
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      phoneNumbersIndex: 1,
      timezoneOverride: 'test-value',
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
    } as never;
    const wire = leadDetailResponseRequest.jsonOrThrow(value);
    const roundTripped = leadDetailResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string leadId', () => {
    const value = {
      leadId: 42,
      recipientId: 'test-value',
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      phoneNumbersIndex: 1,
      timezoneOverride: 'test-value',
      userId: 'test-value',
      attemptCount: 1,
      failureCount: 1,
      callbackCount: 1,
      redirectCount: 1,
      doNotCall: true,
      terminalDisposition: 'campaign_ended',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      dynamicVariables: { key: {} },
      overrides: {
        language: 'test-value',
        firstMessage: 'test-value',
        prompt: 'test-value',
        voiceId: 'test-value',
      },
      delivery: {
        status: 'pending',
        stage: 'queued',
        sentAtUnix: 1,
        deliveredAtUnix: 1,
        readAtUnix: 1,
        repliedAtUnix: 1,
        failedAtUnix: 1,
        errorMessage: 'test-value',
      },
    } as unknown;
    expect(() => leadDetailResponseRequest.jsonOrThrow(value)).toThrow();
  });
});

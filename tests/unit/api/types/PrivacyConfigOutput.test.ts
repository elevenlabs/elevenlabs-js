import { describe, it, expect } from '@jest/globals';
import {
  privacyConfigOutput,
  privacyConfigOutputRequest,
  privacyConfigOutputResponse,
} from '../../../../src/api/types/PrivacyConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PrivacyConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit recordVoice', () => {
    const value = {
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit retentionDays', () => {
    const value = {
      recordVoice: true,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deleteTranscriptAndPii', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteAudio: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deleteAudio', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyToExistingConversations', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit zeroRetentionMode', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      applyToExistingConversations: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationHistoryRedaction', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      userMemory: {
        enabled: true,
        scale: 'minimal',
        identityPolicy: { rules: [{ verificationMethod: 'unverified' }] },
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userMemory', () => {
    const value = {
      recordVoice: true,
      retentionDays: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
      applyToExistingConversations: true,
      zeroRetentionMode: true,
      conversationHistoryRedaction: {
        enabled: true,
        entities: ['name'],
        excludedDataCollectionIds: ['test-value'],
      },
    } as never;
    const wire = privacyConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = privacyConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

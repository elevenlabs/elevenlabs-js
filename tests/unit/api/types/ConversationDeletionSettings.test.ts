import { describe, it, expect } from '@jest/globals';
import {
  conversationDeletionSettings,
  conversationDeletionSettingsRequest,
  conversationDeletionSettingsResponse,
} from '../../../../src/api/types/ConversationDeletionSettings';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationDeletionSettings', () => {
  it('round-trips fully populated', () => {
    const value = {
      deletionTimeUnixSecs: 1,
      deletedLogsAtTimeUnixSecs: 1,
      deletedAudioAtTimeUnixSecs: 1,
      deletedTranscriptAtTimeUnixSecs: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deletionTimeUnixSecs', () => {
    const value = {
      deletedLogsAtTimeUnixSecs: 1,
      deletedAudioAtTimeUnixSecs: 1,
      deletedTranscriptAtTimeUnixSecs: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deletedLogsAtTimeUnixSecs', () => {
    const value = {
      deletionTimeUnixSecs: 1,
      deletedAudioAtTimeUnixSecs: 1,
      deletedTranscriptAtTimeUnixSecs: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deletedAudioAtTimeUnixSecs', () => {
    const value = {
      deletionTimeUnixSecs: 1,
      deletedLogsAtTimeUnixSecs: 1,
      deletedTranscriptAtTimeUnixSecs: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deletedTranscriptAtTimeUnixSecs', () => {
    const value = {
      deletionTimeUnixSecs: 1,
      deletedLogsAtTimeUnixSecs: 1,
      deletedAudioAtTimeUnixSecs: 1,
      deleteTranscriptAndPii: true,
      deleteAudio: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deleteTranscriptAndPii', () => {
    const value = {
      deletionTimeUnixSecs: 1,
      deletedLogsAtTimeUnixSecs: 1,
      deletedAudioAtTimeUnixSecs: 1,
      deletedTranscriptAtTimeUnixSecs: 1,
      deleteAudio: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deleteAudio', () => {
    const value = {
      deletionTimeUnixSecs: 1,
      deletedLogsAtTimeUnixSecs: 1,
      deletedAudioAtTimeUnixSecs: 1,
      deletedTranscriptAtTimeUnixSecs: 1,
      deleteTranscriptAndPii: true,
    } as never;
    const wire = conversationDeletionSettingsRequest.jsonOrThrow(value);
    const roundTripped = conversationDeletionSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

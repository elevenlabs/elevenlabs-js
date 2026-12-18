import { describe, it, expect } from '@jest/globals';
import {
  textToDialogueMultiClientMessageVoiceSettings,
  textToDialogueMultiClientMessageVoiceSettingsRequest,
  textToDialogueMultiClientMessageVoiceSettingsResponse,
} from '../../../../src/api/types/TextToDialogueMultiClientMessageVoiceSettings';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TextToDialogueMultiClientMessageVoiceSettings', () => {
  it('round-trips fully populated', () => {
    const value = { stability: 0, similarity: 0, cloneStrength: 0 } as never;
    const wire = textToDialogueMultiClientMessageVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueMultiClientMessageVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = { similarity: 0, cloneStrength: 0 } as never;
    const wire = textToDialogueMultiClientMessageVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueMultiClientMessageVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarity', () => {
    const value = { stability: 0, cloneStrength: 0 } as never;
    const wire = textToDialogueMultiClientMessageVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueMultiClientMessageVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cloneStrength', () => {
    const value = { stability: 0, similarity: 0 } as never;
    const wire = textToDialogueMultiClientMessageVoiceSettingsRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueMultiClientMessageVoiceSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});

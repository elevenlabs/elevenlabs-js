import * as core from '../../core';

export interface TextToDialogueMultiClientMessageInputsItem {
  /** Text to convert to speech. */
  text: string;
  /** Voice ID for this segment. */
  voiceId: string;
  /** Signal that this input starts a new speaker turn for prosody continuity. */
  newTurn?: boolean;
}
/**
 * zurg schema for the TextToDialogueMultiClientMessageInputsItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textToDialogueMultiClientMessageInputsItem: core.serialization.Schema<
  any,
  TextToDialogueMultiClientMessageInputsItem
> = core.serialization.object({
  text: core.serialization.string(),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  newTurn: core.serialization.property('new_turn', core.serialization.boolean().optional()),
});
export const textToDialogueMultiClientMessageInputsItemResponse =
  textToDialogueMultiClientMessageInputsItem;
export const textToDialogueMultiClientMessageInputsItemRequest =
  textToDialogueMultiClientMessageInputsItem;

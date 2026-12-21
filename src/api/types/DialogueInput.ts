import * as core from '../../core';

export interface DialogueInput {
  /** The text to be converted into speech. */
  text: string;
  /** The ID of the voice to be used for the generation. */
  voiceId: string;
}
/**
 * zurg schema for the DialogueInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dialogueInput: core.serialization.Schema<any, DialogueInput> =
  core.serialization.object({
    text: core.serialization.string(),
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
  });
export const dialogueInputResponse = dialogueInput;
export const dialogueInputRequest = dialogueInput;

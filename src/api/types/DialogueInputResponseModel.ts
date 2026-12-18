import * as core from '../../core';

export interface DialogueInputResponseModel {
  /** The text of the dialogue input line. */
  text: string;
  /** The ID of the voice used for this dialogue input line. */
  voiceId: string;
  /** The name of the voice used for this dialogue input line. */
  voiceName: string;
}
/**
 * zurg schema for the DialogueInputResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dialogueInputResponseModel: core.serialization.Schema<
  any,
  DialogueInputResponseModel
> = core.serialization.object({
  text: core.serialization.string(),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  voiceName: core.serialization.property('voice_name', core.serialization.string()),
});
export const dialogueInputResponseModelResponse = dialogueInputResponseModel;
export const dialogueInputResponseModelRequest = dialogueInputResponseModel;

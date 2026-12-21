import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dialogueInputRequest, dialogueInputResponse } from '../../api/types/DialogueInput';

export const DialogueInput: core.serialization.Schema<DialogueInput.Raw, ElevenLabs.DialogueInput> =
  dialogueInputResponse;

export declare namespace DialogueInput {
  export interface Raw {
    text: string;
    voice_id: string;
  }
}

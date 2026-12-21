import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueClientMessageInputsItemRequest,
  textToDialogueClientMessageInputsItemResponse,
} from '../../api/types/TextToDialogueClientMessageInputsItem';

export const TextToDialogueClientMessageInputsItem: core.serialization.Schema<
  TextToDialogueClientMessageInputsItem.Raw,
  ElevenLabs.TextToDialogueClientMessageInputsItem
> = textToDialogueClientMessageInputsItemResponse;

export declare namespace TextToDialogueClientMessageInputsItem {
  export interface Raw {
    text: string;
    voice_id: string;
    new_turn?: boolean | null;
  }
}

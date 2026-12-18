import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueMultiClientMessageInputsItemRequest,
  textToDialogueMultiClientMessageInputsItemResponse,
} from '../../api/types/TextToDialogueMultiClientMessageInputsItem';

export const TextToDialogueMultiClientMessageInputsItem: core.serialization.Schema<
  TextToDialogueMultiClientMessageInputsItem.Raw,
  ElevenLabs.TextToDialogueMultiClientMessageInputsItem
> = textToDialogueMultiClientMessageInputsItemResponse;

export declare namespace TextToDialogueMultiClientMessageInputsItem {
  export interface Raw {
    text: string;
    voice_id: string;
    new_turn?: boolean | null;
  }
}

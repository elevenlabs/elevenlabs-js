import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueMultiClientMessageRequest,
  textToDialogueMultiClientMessageResponse,
} from '../../api/types/TextToDialogueMultiClientMessage';
import type { TextToDialogueMultiClientMessageInputsItem } from './TextToDialogueMultiClientMessageInputsItem';
import type { TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem } from './TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem';
import type { TextToDialogueMultiClientMessageVoiceSettings } from './TextToDialogueMultiClientMessageVoiceSettings';

export const TextToDialogueMultiClientMessage: core.serialization.Schema<
  TextToDialogueMultiClientMessage.Raw,
  ElevenLabs.TextToDialogueMultiClientMessage
> = textToDialogueMultiClientMessageResponse;

export declare namespace TextToDialogueMultiClientMessage {
  export interface Raw {
    inputs?: TextToDialogueMultiClientMessageInputsItem.Raw[] | null;
    flush?: boolean | null;
    close_socket?: boolean | null;
    keep_alive?: boolean | null;
    xi_api_key?: string | null;
    authorization?: string | null;
    single_use_token?: string | null;
    voices?: string[] | null;
    voice_settings?: TextToDialogueMultiClientMessageVoiceSettings.Raw | null;
    pronunciation_dictionary_locators?:
      | TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem.Raw[]
      | null;
    context_id?: string | null;
    close_context?: boolean | null;
  }
}

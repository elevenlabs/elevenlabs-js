import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueClientMessageRequest,
  textToDialogueClientMessageResponse,
} from '../../api/types/TextToDialogueClientMessage';
import type { TextToDialogueClientMessageInputsItem } from './TextToDialogueClientMessageInputsItem';
import type { TextToDialogueClientMessagePronunciationDictionaryLocatorsItem } from './TextToDialogueClientMessagePronunciationDictionaryLocatorsItem';
import type { TextToDialogueClientMessageVoiceSettings } from './TextToDialogueClientMessageVoiceSettings';

export const TextToDialogueClientMessage: core.serialization.Schema<
  TextToDialogueClientMessage.Raw,
  ElevenLabs.TextToDialogueClientMessage
> = textToDialogueClientMessageResponse;

export declare namespace TextToDialogueClientMessage {
  export interface Raw {
    inputs?: TextToDialogueClientMessageInputsItem.Raw[] | null;
    flush?: boolean | null;
    close_socket?: boolean | null;
    keep_alive?: boolean | null;
    xi_api_key?: string | null;
    authorization?: string | null;
    single_use_token?: string | null;
    voices?: string[] | null;
    voice_settings?: TextToDialogueClientMessageVoiceSettings.Raw | null;
    pronunciation_dictionary_locators?:
      | TextToDialogueClientMessagePronunciationDictionaryLocatorsItem.Raw[]
      | null;
  }
}

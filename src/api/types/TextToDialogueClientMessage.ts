import * as core from '../../core';
import {
  TextToDialogueClientMessageInputsItem,
  textToDialogueClientMessageInputsItem,
} from './TextToDialogueClientMessageInputsItem';
import {
  TextToDialogueClientMessageVoiceSettings,
  textToDialogueClientMessageVoiceSettings,
} from './TextToDialogueClientMessageVoiceSettings';
import {
  TextToDialogueClientMessagePronunciationDictionaryLocatorsItem,
  textToDialogueClientMessagePronunciationDictionaryLocatorsItem,
} from './TextToDialogueClientMessagePronunciationDictionaryLocatorsItem';

export interface TextToDialogueClientMessage {
  inputs?: TextToDialogueClientMessageInputsItem[];
  flush?: boolean;
  closeSocket?: boolean;
  keepAlive?: boolean;
  xiApiKey?: string;
  authorization?: string;
  singleUseToken?: string;
  /** List of voice IDs to register for the connection. */
  voices?: string[];
  /** Voice settings for the connection. */
  voiceSettings?: TextToDialogueClientMessageVoiceSettings;
  pronunciationDictionaryLocators?: TextToDialogueClientMessagePronunciationDictionaryLocatorsItem[];
}
/**
 * zurg schema for the TextToDialogueClientMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textToDialogueClientMessage: core.serialization.Schema<
  any,
  TextToDialogueClientMessage
> = core.serialization.object({
  inputs: core.serialization
    .list(core.serialization.lazy(() => textToDialogueClientMessageInputsItem))
    .optional(),
  flush: core.serialization.boolean().optional(),
  closeSocket: core.serialization.property('close_socket', core.serialization.boolean().optional()),
  keepAlive: core.serialization.property('keep_alive', core.serialization.boolean().optional()),
  xiApiKey: core.serialization.property('xi_api_key', core.serialization.string().optional()),
  authorization: core.serialization.string().optional(),
  singleUseToken: core.serialization.property(
    'single_use_token',
    core.serialization.string().optional(),
  ),
  voices: core.serialization.list(core.serialization.string()).optional(),
  voiceSettings: core.serialization.property(
    'voice_settings',
    core.serialization.lazy(() => textToDialogueClientMessageVoiceSettings).optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(
        core.serialization.lazy(
          () => textToDialogueClientMessagePronunciationDictionaryLocatorsItem,
        ),
      )
      .optional(),
  ),
});
export const textToDialogueClientMessageResponse = textToDialogueClientMessage;
export const textToDialogueClientMessageRequest = textToDialogueClientMessage;

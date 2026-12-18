import * as core from '../../core';
import {
  TextToDialogueMultiClientMessageInputsItem,
  textToDialogueMultiClientMessageInputsItem,
} from './TextToDialogueMultiClientMessageInputsItem';
import {
  TextToDialogueMultiClientMessageVoiceSettings,
  textToDialogueMultiClientMessageVoiceSettings,
} from './TextToDialogueMultiClientMessageVoiceSettings';
import {
  TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem,
  textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem,
} from './TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem';

/**
 * Client -> server message for the multi-context endpoint.

Adds a ``context_id`` so several independent dialogue streams can be
multiplexed over a single socket. ``voices``/``voice_settings``/
``pronunciation_dictionary_locators`` apply to a context's first message
(not the connection).
 */
export interface TextToDialogueMultiClientMessage {
  inputs?: TextToDialogueMultiClientMessageInputsItem[];
  flush?: boolean;
  closeSocket?: boolean;
  keepAlive?: boolean;
  xiApiKey?: string;
  authorization?: string;
  singleUseToken?: string;
  /** List of voice IDs to register for the connection. */
  voices?: string[];
  /** Voice settings for the connection. */
  voiceSettings?: TextToDialogueMultiClientMessageVoiceSettings;
  pronunciationDictionaryLocators?: TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem[];
  /** Context ID for an independent dialogue stream within the socket. */
  contextId?: string;
  /** Flush and close this context, leaving other contexts open. */
  closeContext?: boolean;
}
/**
 * zurg schema for the TextToDialogueMultiClientMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textToDialogueMultiClientMessage: core.serialization.Schema<
  any,
  TextToDialogueMultiClientMessage
> = core.serialization.object({
  inputs: core.serialization
    .list(core.serialization.lazy(() => textToDialogueMultiClientMessageInputsItem))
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
    core.serialization.lazy(() => textToDialogueMultiClientMessageVoiceSettings).optional(),
  ),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(
        core.serialization.lazy(
          () => textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem,
        ),
      )
      .optional(),
  ),
  contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  closeContext: core.serialization.property(
    'close_context',
    core.serialization.boolean().optional(),
  ),
});
export const textToDialogueMultiClientMessageResponse = textToDialogueMultiClientMessage;
export const textToDialogueMultiClientMessageRequest = textToDialogueMultiClientMessage;

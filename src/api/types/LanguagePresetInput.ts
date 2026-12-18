import * as core from '../../core';
import {
  ConversationConfigClientOverrideInput,
  conversationConfigClientOverrideInput,
} from './ConversationConfigClientOverrideInput';
import { LanguagePresetTranslation, languagePresetTranslation } from './LanguagePresetTranslation';

export interface LanguagePresetInput {
  overrides: ConversationConfigClientOverrideInput;
  /** The translation of the first message */
  firstMessageTranslation?: LanguagePresetTranslation;
  /** The translation of the soft timeout message */
  softTimeoutTranslation?: LanguagePresetTranslation;
  /** The translation of the noisy environment message */
  noisyEnvironmentMessageTranslation?: LanguagePresetTranslation;
}
/**
 * zurg schema for the LanguagePresetInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languagePresetInput: core.serialization.Schema<any, LanguagePresetInput> =
  core.serialization.object({
    overrides: core.serialization.lazy(() => conversationConfigClientOverrideInput),
    firstMessageTranslation: core.serialization.property(
      'first_message_translation',
      core.serialization.lazy(() => languagePresetTranslation).optional(),
    ),
    softTimeoutTranslation: core.serialization.property(
      'soft_timeout_translation',
      core.serialization.lazy(() => languagePresetTranslation).optional(),
    ),
    noisyEnvironmentMessageTranslation: core.serialization.property(
      'noisy_environment_message_translation',
      core.serialization.lazy(() => languagePresetTranslation).optional(),
    ),
  });
export const languagePresetInputResponse = languagePresetInput;
export const languagePresetInputRequest = languagePresetInput;

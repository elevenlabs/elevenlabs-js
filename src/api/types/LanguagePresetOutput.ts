import * as core from '../../core';
import {
  ConversationConfigClientOverrideOutput,
  conversationConfigClientOverrideOutput,
} from './ConversationConfigClientOverrideOutput';
import { LanguagePresetTranslation, languagePresetTranslation } from './LanguagePresetTranslation';

export interface LanguagePresetOutput {
  overrides: ConversationConfigClientOverrideOutput;
  /** The translation of the first message */
  firstMessageTranslation?: LanguagePresetTranslation;
  /** The translation of the soft timeout message */
  softTimeoutTranslation?: LanguagePresetTranslation;
  /** The translation of the noisy environment message */
  noisyEnvironmentMessageTranslation?: LanguagePresetTranslation;
}
/**
 * zurg schema for the LanguagePresetOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languagePresetOutput: core.serialization.Schema<any, LanguagePresetOutput> =
  core.serialization.object({
    overrides: core.serialization.lazy(() => conversationConfigClientOverrideOutput),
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
export const languagePresetOutputResponse = languagePresetOutput;
export const languagePresetOutputRequest = languagePresetOutput;

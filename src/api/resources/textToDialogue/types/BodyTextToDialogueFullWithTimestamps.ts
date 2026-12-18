import * as core from '../../../../core';
import { DialogueInput, dialogueInput } from '../../../types/DialogueInput';
import {
  ToDialogueSettingsResponseModel,
  toDialogueSettingsResponseModel,
} from '../../../types/ToDialogueSettingsResponseModel';
import {
  PronunciationDictionaryVersionLocator,
  pronunciationDictionaryVersionLocator,
} from '../../../types/PronunciationDictionaryVersionLocator';
import {
  BodyTextToDialogueFullWithTimestampsApplyTextNormalization,
  bodyTextToDialogueFullWithTimestampsApplyTextNormalization,
} from './BodyTextToDialogueFullWithTimestampsApplyTextNormalization';
import { EffectsSpecInput, effectsSpecInput } from '../../../types/EffectsSpecInput';
import { BodyTextToDialogueFullWithTimestamps } from '../client/requests/BodyTextToDialogueFullWithTimestamps';

export type { BodyTextToDialogueFullWithTimestamps };
/**
 * zurg schema for the BodyTextToDialogueFullWithTimestamps model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyTextToDialogueFullWithTimestamps = core.serialization.object({
  inputs: core.serialization.list(core.serialization.lazy(() => dialogueInput)),
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
  languageCode: core.serialization.property(
    'language_code',
    core.serialization.string().optional(),
  ),
  settings: core.serialization.lazy(() => toDialogueSettingsResponseModel).optional(),
  pronunciationDictionaryLocators: core.serialization.property(
    'pronunciation_dictionary_locators',
    core.serialization
      .list(core.serialization.lazy(() => pronunciationDictionaryVersionLocator))
      .optional(),
  ),
  seed: core.serialization.number().optional(),
  applyTextNormalization: core.serialization.property(
    'apply_text_normalization',
    core.serialization
      .lazy(() => bodyTextToDialogueFullWithTimestampsApplyTextNormalization)
      .optional(),
  ),
  usePvcAsIvc: core.serialization.property(
    'use_pvc_as_ivc',
    core.serialization.boolean().optional(),
  ),
  previousRequestIds: core.serialization.property(
    'previous_request_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  nextRequestIds: core.serialization.property(
    'next_request_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  previousText: core.serialization.property(
    'previous_text',
    core.serialization.string().optional(),
  ),
  futureText: core.serialization.property('future_text', core.serialization.string().optional()),
  audioEffects: core.serialization.property(
    'audio_effects',
    core.serialization.lazy(() => effectsSpecInput).optional(),
  ),
});
export const bodyTextToDialogueFullWithTimestampsResponse = bodyTextToDialogueFullWithTimestamps;
export const bodyTextToDialogueFullWithTimestampsRequest = bodyTextToDialogueFullWithTimestamps;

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
  BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization,
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization,
} from './BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization';
import { EffectsSpecInput, effectsSpecInput } from '../../../types/EffectsSpecInput';
import { BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost } from '../client/requests/BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost';

export type { BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost };
/**
 * zurg schema for the BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost =
  core.serialization.object({
    inputs: core.serialization.list(core.serialization.lazy(() => dialogueInput)),
    modelId: core.serialization.property('model_id', core.serialization.string().optional()),
    languageCode: core.serialization.property(
      'language_code',
      core.serialization.string().optional(),
    ),
    settings: core.serialization.lazy(() => toDialogueSettingsResponseModel).optional(),
    previousText: core.serialization.property(
      'previous_text',
      core.serialization.string().optional(),
    ),
    futureText: core.serialization.property('future_text', core.serialization.string().optional()),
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
        .lazy(
          () =>
            bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization,
        )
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
    audioEffects: core.serialization.property(
      'audio_effects',
      core.serialization.lazy(() => effectsSpecInput).optional(),
    ),
  });
export const bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostResponse =
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost;
export const bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostRequest =
  bodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPost;

import * as core from '../../core';
import {
  DubbingLanguageResponseStatus,
  dubbingLanguageResponseStatus,
} from './DubbingLanguageResponseStatus';
import { DubbingVoiceSettings, dubbingVoiceSettings } from './DubbingVoiceSettings';
import { DubbingLanguageOutputs, dubbingLanguageOutputs } from './DubbingLanguageOutputs';
import { DubbingErrorResponse, dubbingErrorResponse } from './DubbingErrorResponse';
import { VoicesNotPermittedWarning, voicesNotPermittedWarning } from './VoicesNotPermittedWarning';

export interface DubbingLanguageResponse {
  /** Unique identifier of the language target. */
  languageId: string;
  /** Identifier of the parent dubbing project. */
  projectId: string;
  /** BCP-47 language tag this target is dubbed into. */
  targetLanguage: string;
  /** Lifecycle status: `queued` (waiting on the project to be ready, or on a worker), `processing` while it is being dubbed, `completed` once its output is available, `stale` when the transcript changed after the output was produced, or `failed`. */
  status: DubbingLanguageResponseStatus;
  /** Dubbing model this target is dubbed with, inherited from the project and not selectable per language. */
  modelId?: string;
  /** Voice settings applied to every speaker in this language. Null on V1 models when none were set, where the strength is chosen per language pair. */
  voiceSettings?: DubbingVoiceSettings;
  /** Signed output URLs; null until the target has produced an output (present once `completed`, and kept while `stale` — compare `output_revision` against `revision` to tell whether the output is up to date). */
  outputs?: DubbingLanguageOutputs;
  /** Monotonic counter incremented whenever this target's transcript changes (a source edit affecting it, or an edit to its translation). */
  revision: number;
  /** The `revision` the current dubbed output was generated from; equal to `revision` when up to date, and lower when `stale`. This is null until a generation has completed. */
  outputRevision?: number;
  /** Why this language failed; null unless `status` is `failed`, and also null for the few languages that failed before failure reporting was introduced. A code of `project_failed` means the parent project failed, so read the project for the underlying cause. */
  error?: DubbingErrorResponse;
  /** Non-fatal conditions raised while dubbing this language, empty when there are none. Reflects the latest generation. Conditions raised while preparing the source are reported on the project instead. */
  warnings?: VoicesNotPermittedWarning[];
  /** When the language target was created. */
  createdAt: Date;
  /** When the language target was last updated. */
  updatedAt: Date;
}
/**
 * zurg schema for the DubbingLanguageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingLanguageResponse: core.serialization.Schema<any, DubbingLanguageResponse> =
  core.serialization.object({
    languageId: core.serialization.property('language_id', core.serialization.string()),
    projectId: core.serialization.property('project_id', core.serialization.string()),
    targetLanguage: core.serialization.property('target_language', core.serialization.string()),
    status: core.serialization.lazy(() => dubbingLanguageResponseStatus),
    modelId: core.serialization.property('model_id', core.serialization.string().optional()),
    voiceSettings: core.serialization.property(
      'voice_settings',
      core.serialization.lazy(() => dubbingVoiceSettings).optional(),
    ),
    outputs: core.serialization.lazy(() => dubbingLanguageOutputs).optional(),
    revision: core.serialization.number(),
    outputRevision: core.serialization.property(
      'output_revision',
      core.serialization.number().optional(),
    ),
    error: core.serialization.lazy(() => dubbingErrorResponse).optional(),
    warnings: core.serialization
      .list(core.serialization.lazy(() => voicesNotPermittedWarning))
      .optional(),
    createdAt: core.serialization.property('created_at', core.serialization.date()),
    updatedAt: core.serialization.property('updated_at', core.serialization.date()),
  });
export const dubbingLanguageResponseResponse = dubbingLanguageResponse;
export const dubbingLanguageResponseRequest = dubbingLanguageResponse;

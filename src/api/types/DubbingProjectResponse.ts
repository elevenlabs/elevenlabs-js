import * as core from '../../core';
import {
  DubbingProjectResponseStatus,
  dubbingProjectResponseStatus,
} from './DubbingProjectResponseStatus';
import { DubbingSourceMediaInfo, dubbingSourceMediaInfo } from './DubbingSourceMediaInfo';
import { DubbingErrorResponse, dubbingErrorResponse } from './DubbingErrorResponse';
import { VoicesNotPermittedWarning, voicesNotPermittedWarning } from './VoicesNotPermittedWarning';

export interface DubbingProjectResponse {
  /** Unique identifier of the dubbing project. */
  projectId: string;
  /** Lifecycle status of the project: `queued` before the source is picked up, `preparing` while it is transcribed, `ready` once transcription is done and language targets can start, or `failed`. A project is never reported as `processing` — that value belongs to language targets. */
  status: DubbingProjectResponseStatus;
  /** The free-form string you supplied as `reference` when creating the project, or null if you supplied none. */
  reference?: string;
  /** BCP-47 language tag of the source media (null if auto-detected). */
  sourceLanguage?: string;
  /** Dubbing model every language target of this project is dubbed with. Fixed at create time and not selectable per language. */
  modelId?: string;
  /** Source media metadata, populated once the source has been fetched and decoded (shortly after create, before the project is `ready`); null until then. */
  media?: DubbingSourceMediaInfo;
  /** Identifiers of the language targets under this project. Populated when a single project is fetched, and on create when `target_language` creates one. Always empty in list responses — list the project's language targets instead. */
  languageIds?: string[];
  /** IDs of the workspace webhooks notified as this project and its languages reach `ready`, `completed`, or `failed`. */
  webhookIds?: string[];
  /** Monotonic counter incremented whenever the source transcript is edited (segment add/edit/delete). */
  revision: number;
  /** Why the project failed; null unless `status` is `failed`. Also null for the few projects that failed before failure reporting was introduced. */
  error?: DubbingErrorResponse;
  /** Non-fatal conditions raised while preparing the source, empty when there are none. Reflects the latest preparation. Conditions raised while dubbing a particular language are reported on that language instead. */
  warnings?: VoicesNotPermittedWarning[];
  /** When the project was created. */
  createdAt: Date;
  /** When the project was last updated. */
  updatedAt: Date;
}
/**
 * zurg schema for the DubbingProjectResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingProjectResponse: core.serialization.Schema<any, DubbingProjectResponse> =
  core.serialization.object({
    projectId: core.serialization.property('project_id', core.serialization.string()),
    status: core.serialization.lazy(() => dubbingProjectResponseStatus),
    reference: core.serialization.string().optional(),
    sourceLanguage: core.serialization.property(
      'source_language',
      core.serialization.string().optional(),
    ),
    modelId: core.serialization.property('model_id', core.serialization.string().optional()),
    media: core.serialization.lazy(() => dubbingSourceMediaInfo).optional(),
    languageIds: core.serialization.property(
      'language_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    webhookIds: core.serialization.property(
      'webhook_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    revision: core.serialization.number(),
    error: core.serialization.lazy(() => dubbingErrorResponse).optional(),
    warnings: core.serialization
      .list(core.serialization.lazy(() => voicesNotPermittedWarning))
      .optional(),
    createdAt: core.serialization.property('created_at', core.serialization.date()),
    updatedAt: core.serialization.property('updated_at', core.serialization.date()),
  });
export const dubbingProjectResponseResponse = dubbingProjectResponse;
export const dubbingProjectResponseRequest = dubbingProjectResponse;

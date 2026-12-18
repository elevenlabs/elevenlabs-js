import * as core from '../../../../../../core';
import {
  CreateProjectRequestModelId,
  createProjectRequestModelId,
} from './CreateProjectRequestModelId';

export interface BodyCreateDubbingProjectV1DubbingProjectPost {
  /** The source media file to dub: an audio or video file of at most 3 GiB. Provide this or `source_url`, not both. */
  file?: core.file.Uploadable;
  /** Public HTTP(S) URL the source media is fetched from server-side, subject to the same size and format limits as an upload. Provide this or `file`, not both. */
  sourceUrl?: string;
  /** Optional free-form string (at most 500 characters) to identify the project on your end. Stored and echoed back verbatim; it does not affect the dub. */
  reference?: string;
  /** BCP-47 language tag of the source media; must be a language the transcription model supports. Any region or script subtag is ignored, since transcription is per-language. Omit to auto-detect. */
  sourceLanguage?: string;
  /** Dubbing model (`dubbing_v1`, `dubbing_v2` or `dubbing_v2.5`) every language target of this project is dubbed with. Defaults to `dubbing_v2.5`. Fixed at create time — the source is prepared for this model, so neither the project nor an individual target can change it later. */
  modelId?: CreateProjectRequestModelId;
  /** Key terms to bias transcription and translation toward (for example, product or brand names). At most 1,000 terms; each term at most 50 characters and 5 words; the characters `<>{}[]\` are not allowed. Terms are trimmed and deduplicated. Repeat the field once per term, or pass a single JSON array. */
  keyterms?: string[];
  /** IDs of workspace webhooks to notify as this project progresses — the alternative to polling, and what we recommend. Each receives a `dubbing_project_ready` or `dubbing_project_failed` event for the project, and a `dubbing_language_completed` or `dubbing_language_failed` event for every language under it; `dubbing_language_completed` carries the output download URLs. At most 3 IDs, each already configured in your workspace — see [Webhooks](https://elevenlabs.io/docs/eleven-api/resources/webhooks) for how to create one and verify its signature. Repeat the field once per ID, or pass a single JSON array or comma-separated string. Delivery is best-effort and can repeat, so we recommend handling events idempotently. */
  webhookIds?: string[];
  /** Optional shortcut: also create a language target in this BCP-47 language, queued to start once the project is ready — equivalent to creating the project and then creating one language target. Must be one of the [languages the dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects. This is the first language target, so it consumes the project's minimum charge rather than adding to it. Its ID is returned in `language_ids`. */
  targetLanguage?: string;
  /** Queue priority of this project, from 0 (lowest, the default) to 9 (highest). When your workspace has more dubbing work waiting than its concurrency limit allows, waiting work from higher-priority projects on the same model starts first; work of equal priority starts in the order it was submitted. It only reorders your own waiting work (shared by all workspaces under one consolidated billing account), and does not affect work already running, cost, or your place relative to other accounts. */
  priority?: number;
  /** Enterprise only. Optional JSON transcript to use instead of transcribing the source: a `{"segments": [...]}` document, at most 20,000 segments and 4 MiB. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript) for the segment fields and their constraints. `source_language` is required whenever a transcript is provided. If any segment carries a `translation`, `target_language` is required and every segment must carry one; those translations seed the target created via `target_language`, which then skips machine translation. */
  transcript?: core.file.Uploadable;
}
/**
 * zurg schema for the BodyCreateDubbingProjectV1DubbingProjectPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateDubbingProjectV1DubbingProjectPost: core.serialization.Schema<
  any,
  BodyCreateDubbingProjectV1DubbingProjectPost
> = core.serialization.object({
  file: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
  reference: core.serialization.string().optional(),
  sourceLanguage: core.serialization.property(
    'source_language',
    core.serialization.string().optional(),
  ),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => createProjectRequestModelId).optional(),
  ),
  keyterms: core.serialization.list(core.serialization.string()).optional(),
  webhookIds: core.serialization.property(
    'webhook_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  targetLanguage: core.serialization.property(
    'target_language',
    core.serialization.string().optional(),
  ),
  priority: core.serialization.number().optional(),
  transcript: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
});
export const bodyCreateDubbingProjectV1DubbingProjectPostResponse =
  bodyCreateDubbingProjectV1DubbingProjectPost;
export const bodyCreateDubbingProjectV1DubbingProjectPostRequest =
  bodyCreateDubbingProjectV1DubbingProjectPost;

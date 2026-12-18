import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import {
  TemplateAudioOutputFailureReason,
  templateAudioOutputFailureReason,
} from './TemplateAudioOutputFailureReason';
import { TemplateAudioOutputType, templateAudioOutputType } from './TemplateAudioOutputType';

/**
 * An `audio` output, downloaded from `content_url` once completed.
 */
export interface TemplateAudioOutput {
  /** The id of the generation behind this output. Pass it as a `generation` reference to use the output as an input elsewhere. */
  id: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The category of failure. Present only when `status` is `failed`. */
  failureReason?: TemplateAudioOutputFailureReason;
  /** A human-readable description of the failure. Present only when `status` is `failed`. Failed generations are not charged. */
  errorMessage?: string;
  /** A signed URL to download the generated media from. Present only when `status` is `completed`. It expires about an hour after this response is returned; fetch the run again for a fresh URL. */
  contentUrl?: string;
  /** The MIME type of the generated media. Present only when `status` is `completed`. */
  contentMimeType?: string;
  /** The kind of output: the `type` of the port's `content_schema`. */
  type: 'audio';
}
/**
 * zurg schema for the TemplateAudioOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateAudioOutput: core.serialization.Schema<any, TemplateAudioOutput> =
  core.serialization.object({
    id: core.serialization.string(),
    status: core.serialization.lazy(() => templateRunStatus),
    failureReason: core.serialization.property(
      'failure_reason',
      core.serialization.lazy(() => templateAudioOutputFailureReason).optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
    contentUrl: core.serialization.property('content_url', core.serialization.string().optional()),
    contentMimeType: core.serialization.property(
      'content_mime_type',
      core.serialization.string().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, TemplateAudioOutput>;
export const templateAudioOutputResponse = templateAudioOutput;
export const templateAudioOutputRequest = templateAudioOutput;

import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import {
  TemplateStringOutputFailureReason,
  templateStringOutputFailureReason,
} from './TemplateStringOutputFailureReason';
import { TemplateStringOutputType, templateStringOutputType } from './TemplateStringOutputType';

/**
 * A `string` output, delivered as `content` once completed.
 */
export interface TemplateStringOutput {
  /** The id of the generation behind this output. Pass it as a `generation` reference to use the output as an input elsewhere. */
  id: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The category of failure. Present only when `status` is `failed`. */
  failureReason?: TemplateStringOutputFailureReason;
  /** A human-readable description of the failure. Present only when `status` is `failed`. Failed generations are not charged. */
  errorMessage?: string;
  /** The kind of output: the `type` of the port's `content_schema`. */
  type: 'string';
  /** The generated text. Present only when `status` is `completed`. */
  content?: string;
}
/**
 * zurg schema for the TemplateStringOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateStringOutput: core.serialization.Schema<any, TemplateStringOutput> =
  core.serialization.object({
    id: core.serialization.string(),
    status: core.serialization.lazy(() => templateRunStatus),
    failureReason: core.serialization.property(
      'failure_reason',
      core.serialization.lazy(() => templateStringOutputFailureReason).optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
    content: core.serialization.string().optional(),
  }) as unknown as core.serialization.Schema<any, TemplateStringOutput>;
export const templateStringOutputResponse = templateStringOutput;
export const templateStringOutputRequest = templateStringOutput;

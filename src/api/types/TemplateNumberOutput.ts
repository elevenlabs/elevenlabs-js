import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import {
  TemplateNumberOutputFailureReason,
  templateNumberOutputFailureReason,
} from './TemplateNumberOutputFailureReason';
import { TemplateNumberOutputType, templateNumberOutputType } from './TemplateNumberOutputType';

/**
 * A `number` output, delivered as `content` once completed.
 */
export interface TemplateNumberOutput {
  /** The id of the generation behind this output. Pass it as a `generation` reference to use the output as an input elsewhere. */
  id: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The category of failure. Present only when `status` is `failed`. */
  failureReason?: TemplateNumberOutputFailureReason;
  /** A human-readable description of the failure. Present only when `status` is `failed`. Failed generations are not charged. */
  errorMessage?: string;
  /** The kind of output: the `type` of the port's `content_schema`. */
  type: 'number';
  /** The generated number. Present only when `status` is `completed`. Reserved: no template produces this kind of output yet; it is published so that templates which do can be run with the same client. */
  content?: number;
}
/**
 * zurg schema for the TemplateNumberOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateNumberOutput: core.serialization.Schema<any, TemplateNumberOutput> =
  core.serialization.object({
    id: core.serialization.string(),
    status: core.serialization.lazy(() => templateRunStatus),
    failureReason: core.serialization.property(
      'failure_reason',
      core.serialization.lazy(() => templateNumberOutputFailureReason).optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
    content: core.serialization.number().optional(),
  }) as unknown as core.serialization.Schema<any, TemplateNumberOutput>;
export const templateNumberOutputResponse = templateNumberOutput;
export const templateNumberOutputRequest = templateNumberOutput;

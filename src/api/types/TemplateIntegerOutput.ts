import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import {
  TemplateIntegerOutputFailureReason,
  templateIntegerOutputFailureReason,
} from './TemplateIntegerOutputFailureReason';
import { TemplateIntegerOutputType, templateIntegerOutputType } from './TemplateIntegerOutputType';

/**
 * An `integer` output, delivered as `content` once completed.
 */
export interface TemplateIntegerOutput {
  /** The id of the generation behind this output. Pass it as a `generation` reference to use the output as an input elsewhere. */
  id: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The category of failure. Present only when `status` is `failed`. */
  failureReason?: TemplateIntegerOutputFailureReason;
  /** A human-readable description of the failure. Present only when `status` is `failed`. Failed generations are not charged. */
  errorMessage?: string;
  /** The kind of output: the `type` of the port's `content_schema`. */
  type: 'integer';
  /** The generated integer. Present only when `status` is `completed`. Reserved: no template produces this kind of output yet; it is published so that templates which do can be run with the same client. */
  content?: number;
}
/**
 * zurg schema for the TemplateIntegerOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateIntegerOutput: core.serialization.Schema<any, TemplateIntegerOutput> =
  core.serialization.object({
    id: core.serialization.string(),
    status: core.serialization.lazy(() => templateRunStatus),
    failureReason: core.serialization.property(
      'failure_reason',
      core.serialization.lazy(() => templateIntegerOutputFailureReason).optional(),
    ),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
    content: core.serialization.number().optional(),
  }) as unknown as core.serialization.Schema<any, TemplateIntegerOutput>;
export const templateIntegerOutputResponse = templateIntegerOutput;
export const templateIntegerOutputRequest = templateIntegerOutput;

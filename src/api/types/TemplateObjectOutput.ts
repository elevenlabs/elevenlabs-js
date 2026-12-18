import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import {
  TemplateObjectOutputFailureReason,
  templateObjectOutputFailureReason,
} from './TemplateObjectOutputFailureReason';
import { TemplateObjectOutputType, templateObjectOutputType } from './TemplateObjectOutputType';
import { TemplateOutput, templateOutput } from './TemplateOutput';

/**
 * An `object` output, delivered as `content` once completed: one output per
field of the schema's `properties`, each an output in its own right with
its own `status`. There are no dynamic fields.
 */
export interface TemplateObjectOutput {
  /** The id of the generation behind this output. Pass it as a `generation` reference to use the output as an input elsewhere. */
  id: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The category of failure. Present only when `status` is `failed`. */
  failureReason?: TemplateObjectOutputFailureReason;
  /** A human-readable description of the failure. Present only when `status` is `failed`. Failed generations are not charged. */
  errorMessage?: string;
  /** The kind of output: the `type` of the port's `content_schema`. */
  type: 'object';
  /** One output per field, keyed by field name, each following the shape of that field's schema. Present only when `status` is `completed`. Reserved: no template produces this kind of output yet; it is published so that templates which do can be run with the same client. */
  content?: Record<string, TemplateOutput>;
}
const _templateObjectOutput = core.serialization.object({
  id: core.serialization.string(),
  status: core.serialization.lazy(() => templateRunStatus),
  failureReason: core.serialization.property(
    'failure_reason',
    core.serialization.lazy(() => templateObjectOutputFailureReason).optional(),
  ),
  errorMessage: core.serialization.property(
    'error_message',
    core.serialization.string().optional(),
  ),
  content: core.serialization
    .record(
      core.serialization.string(),
      core.serialization.lazy(() => templateOutput),
    )
    .optional(),
});
export const templateObjectOutput = core.serialization.lazyObject(() =>
  _templateObjectOutput.extend(core.serialization.object({})),
) as unknown as core.serialization.Schema<any, TemplateObjectOutput>;
export const templateObjectOutputResponse = templateObjectOutput;
export const templateObjectOutputRequest = templateObjectOutput;

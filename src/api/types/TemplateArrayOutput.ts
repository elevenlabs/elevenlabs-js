import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import {
  TemplateArrayOutputFailureReason,
  templateArrayOutputFailureReason,
} from './TemplateArrayOutputFailureReason';
import { TemplateArrayOutputType, templateArrayOutputType } from './TemplateArrayOutputType';
import { TemplateOutput, templateOutput } from './TemplateOutput';

/**
 * An `array` output, delivered as `content` once the list exists: one output
per element, each an output in its own right with its own `status`, and
the array's `status` the roll-up of theirs. A list can
be arbitrarily long, so `content` is its first page; when `has_more` is
true, `next_cursor` leads to the rest.
 */
export interface TemplateArrayOutput {
  /** The id of the generation behind this output. Pass it as a `generation` reference to use the output as an input elsewhere. */
  id: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The category of failure. Present only when `status` is `failed`. */
  failureReason?: TemplateArrayOutputFailureReason;
  /** A human-readable description of the failure. Present only when `status` is `failed`. Failed generations are not charged. */
  errorMessage?: string;
  /** The kind of output: the `type` of the port's `content_schema`. */
  type: 'array';
  /** The first elements of the list, in order, each following the shape of the schema's `items`. Present once the list exists, possibly before `status` is `completed`; its length and element ids never change after. When `has_more` is true this is not the whole list. Reserved: no template produces this kind of output yet; it is published so that templates which do can be run with the same client. */
  content?: TemplateOutput[];
  /** Pass as `cursor` to a later endpoint to fetch the elements after `content`. `null` when `content` holds the whole list, or before the list exists. Reserved: no template produces this kind of output yet; it is published so that templates which do can be run with the same client. */
  nextCursor?: string;
  /** Whether the list has elements beyond `content`. */
  hasMore?: boolean;
}
const _templateArrayOutput = core.serialization.object({
  id: core.serialization.string(),
  status: core.serialization.lazy(() => templateRunStatus),
  failureReason: core.serialization.property(
    'failure_reason',
    core.serialization.lazy(() => templateArrayOutputFailureReason).optional(),
  ),
  errorMessage: core.serialization.property(
    'error_message',
    core.serialization.string().optional(),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const templateArrayOutput = core.serialization.lazyObject(() =>
  _templateArrayOutput.extend(
    core.serialization.object({
      content: core.serialization.list(core.serialization.lazy(() => templateOutput)).optional(),
    }),
  ),
) as unknown as core.serialization.Schema<any, TemplateArrayOutput>;
export const templateArrayOutputResponse = templateArrayOutput;
export const templateArrayOutputRequest = templateArrayOutput;

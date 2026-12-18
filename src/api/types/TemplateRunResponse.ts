import * as core from '../../core';
import { TemplateRunStatus, templateRunStatus } from './TemplateRunStatus';
import { TemplateOutput, templateOutput } from './TemplateOutput';

/**
 * A template run and its outputs. Every output exists from the moment the
run is created and reports its own `status`; the run's `status` rolls them
up, and the run is finished once it is `completed` or `failed`.
 */
export interface TemplateRunResponse {
  /** The unique identifier of the run. */
  id: string;
  /** The template this run executed, so a webhook consumer running several templates can tell their runs apart without keeping a run-to-template map. */
  templateId: string;
  /** The template version this run executed. Resolved when the run is created, so a run started with `latest` records the concrete version it ran. */
  versionId: string;
  /** Where a run, or one of its outputs, is in its lifecycle. The run's is rolled
up from its outputs' (``aggregate_output_statuses``). A class rather than a
``Literal`` so it publishes as one named enum instead of being inlined into
every kind. */
  status: TemplateRunStatus;
  /** The run's outputs, keyed by output port id. Each is a `TemplateOutput` discriminated on `type`, the `type` of its port's `content_schema`. */
  outputs: Record<string, TemplateOutput>;
}
/**
 * zurg schema for the TemplateRunResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateRunResponse: core.serialization.Schema<any, TemplateRunResponse> =
  core.serialization.object({
    id: core.serialization.string(),
    templateId: core.serialization.property('template_id', core.serialization.string()),
    versionId: core.serialization.property('version_id', core.serialization.string()),
    status: core.serialization.lazy(() => templateRunStatus),
    outputs: core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => templateOutput),
    ),
  });
export const templateRunResponseResponse = templateRunResponse;
export const templateRunResponseRequest = templateRunResponse;

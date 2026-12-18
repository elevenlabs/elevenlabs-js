import * as core from '../../core';
import { TemplateVersion, templateVersion } from './TemplateVersion';

/**
 * A template the caller can run, and its runnable versions.
 */
export interface TemplateSummary {
  /** Pass as `template_id` on `POST /v1/flows/templates/{template_id}/runs`. */
  id: string;
  /** The template's name. */
  name: string;
  /** The template's description, if it has one. */
  description?: string;
  /** The published versions this caller can run, newest first. A version whose graph uses a model that is not available to you through the API is left out, as is one whose stored snapshot is gone; either way the list can be empty while the template still has versions the ElevenLabs app can run. */
  versions: TemplateVersion[];
  /** Whether this template has further published versions beyond the `versions_per_template` returned here. Fetch `GET /v1/flows/templates/{template_id}` with a larger `versions_per_template` to see more of them. */
  hasMoreVersions: boolean;
}
/**
 * zurg schema for the TemplateSummary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateSummary: core.serialization.Schema<any, TemplateSummary> =
  core.serialization.object({
    id: core.serialization.string(),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    versions: core.serialization.list(core.serialization.lazy(() => templateVersion)),
    hasMoreVersions: core.serialization.property('has_more_versions', core.serialization.boolean()),
  });
export const templateSummaryResponse = templateSummary;
export const templateSummaryRequest = templateSummary;

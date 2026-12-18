import * as core from '../../core';
import { TemplatePort, templatePort } from './TemplatePort';

/**
 * A published snapshot of a template, and the ports it runs with.
 */
export interface TemplateVersion {
  /** Pass as `version_id` on `POST /v1/flows/templates/{template_id}/runs` to pin a run to this snapshot. */
  versionId: string;
  /** When this version was published, as a Unix timestamp in seconds. */
  publishedAtUnix: number;
  /** Whether this is the version a run gets when `version_id` is omitted or set to `latest`. */
  isLatest: boolean;
  /** The inputs this version accepts, in canvas order. Every input is required on a run. */
  inputs: TemplatePort[];
  /** The outputs this version produces, in canvas order. */
  outputs: TemplatePort[];
}
/**
 * zurg schema for the TemplateVersion model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateVersion: core.serialization.Schema<any, TemplateVersion> =
  core.serialization.object({
    versionId: core.serialization.property('version_id', core.serialization.string()),
    publishedAtUnix: core.serialization.property('published_at_unix', core.serialization.number()),
    isLatest: core.serialization.property('is_latest', core.serialization.boolean()),
    inputs: core.serialization.list(core.serialization.lazy(() => templatePort)),
    outputs: core.serialization.list(core.serialization.lazy(() => templatePort)),
  });
export const templateVersionResponse = templateVersion;
export const templateVersionRequest = templateVersion;

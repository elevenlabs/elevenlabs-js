import * as core from '../../../../../../../../core';
import { WebhookTarget, webhookTarget } from '../../../../../../../types/WebhookTarget';
import { TemplateRunInput, templateRunInput } from '../../../../../../../types/TemplateRunInput';

/**
 * Request body of ``POST /v1/flows/templates/{template_id}/runs``.
 */
export interface TemplateRunCreateRequest {
  /** Input values keyed by input port id. Every input port of the version being run must be given; a missing or unknown id is rejected. Pass `{}` for a template with no inputs. */
  inputs: Record<string, TemplateRunInput>;
  /** The template snapshot to run. Pass a specific version id to pin that snapshot, or `latest` (the default when omitted) to run the template's most recently published version. Only published versions can be pinned, except by the template's owner, who may also pin an unpublished saved snapshot to try it out before publishing. The live draft is never run through this API. */
  versionId?: string;
  /** Include to send the run's result to the workspace's configured flows webhooks once the run's `status` reaches `completed` or `failed`. One event for the whole run: the `flows_template_run` event's `data` matches the terminal response of `GET /v1/flows/templates/{template_id}/runs/{run_id}`. */
  webhook?: WebhookTarget;
}
/**
 * zurg schema for the TemplateRunCreateRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateRunCreateRequest: core.serialization.Schema<any, TemplateRunCreateRequest> =
  core.serialization.object({
    inputs: core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => templateRunInput),
    ),
    versionId: core.serialization.property('version_id', core.serialization.string().optional()),
    webhook: core.serialization.lazy(() => webhookTarget).optional(),
  });
export const templateRunCreateRequestResponse = templateRunCreateRequest;
export const templateRunCreateRequestRequest = templateRunCreateRequest;

import * as core from '../../core';
import { ContentSchema, contentSchema } from './ContentSchema';

/**
 * One input or output port of a published template version.
 */
export interface TemplatePort {
  /** The port id. Input ids are the keys of the `inputs` map on `POST /v1/flows/templates/{template_id}/runs`; output ids are the keys of the `outputs` map on the run response. */
  id: string;
  contentSchema: ContentSchema;
}
/**
 * zurg schema for the TemplatePort model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templatePort: core.serialization.Schema<any, TemplatePort> = core.serialization.object(
  {
    id: core.serialization.string(),
    contentSchema: core.serialization.property(
      'content_schema',
      core.serialization.lazy(() => contentSchema),
    ),
  },
);
export const templatePortResponse = templatePort;
export const templatePortRequest = templatePort;

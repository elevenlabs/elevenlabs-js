import * as core from '../../core';

/**
 * Additional properties describing a Tool to clients.

NOTE: all properties in ToolAnnotations are **hints**.
They are not guaranteed to provide a faithful description of
tool behavior (including descriptive properties like `title`).

Clients should never make tool use decisions based on ToolAnnotations
received from untrusted servers.
 */
export interface ToolAnnotations {
  title?: string;
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint?: boolean;
}
/**
 * zurg schema for the ToolAnnotations model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const toolAnnotations: core.serialization.Schema<any, ToolAnnotations> =
  core.serialization.object({
    title: core.serialization.string().optional(),
    readOnlyHint: core.serialization.boolean().optional(),
    destructiveHint: core.serialization.boolean().optional(),
    idempotentHint: core.serialization.boolean().optional(),
    openWorldHint: core.serialization.boolean().optional(),
  });
export const toolAnnotationsResponse = toolAnnotations;
export const toolAnnotationsRequest = toolAnnotations;

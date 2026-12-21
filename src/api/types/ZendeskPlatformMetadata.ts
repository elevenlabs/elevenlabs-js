import * as core from '../../core';

export interface ZendeskPlatformMetadata {
  ticketId: string;
}
/**
 * zurg schema for the ZendeskPlatformMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const zendeskPlatformMetadata: core.serialization.Schema<any, ZendeskPlatformMetadata> =
  core.serialization.object({
    ticketId: core.serialization.property('ticket_id', core.serialization.string()),
  });
export const zendeskPlatformMetadataResponse = zendeskPlatformMetadata;
export const zendeskPlatformMetadataRequest = zendeskPlatformMetadata;

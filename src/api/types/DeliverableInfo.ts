import * as core from '../../core';

export interface DeliverableInfo {
  /** A time-limited URL to download the delivered file. */
  signedUrl: string;
  /** The MIME type of the delivered file (e.g. 'video/mp4'). */
  contentType: string;
  /** The name of the delivered file. */
  name: string;
  /** The version number of the deliverable. */
  version?: number;
}
/**
 * zurg schema for the DeliverableInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deliverableInfo: core.serialization.Schema<any, DeliverableInfo> =
  core.serialization.object({
    signedUrl: core.serialization.property('signed_url', core.serialization.string()),
    contentType: core.serialization.property('content_type', core.serialization.string()),
    name: core.serialization.string(),
    version: core.serialization.number().optional(),
  });
export const deliverableInfoResponse = deliverableInfo;
export const deliverableInfoRequest = deliverableInfo;

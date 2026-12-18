import * as core from '../../core';

/**
 * OCSF URL object.

Spec: https://schema.ocsf.io/1.6.0/objects/url
 */
export interface UrlModel {
  /** Full URL string */
  urlString?: string;
  /** URL scheme (e.g., https) */
  scheme?: string;
  /** URL hostname */
  hostname?: string;
  /** URL port */
  port?: number;
  /** URL path */
  path?: string;
  /** URL query string */
  queryString?: string;
}
/**
 * zurg schema for the UrlModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const urlModel: core.serialization.Schema<any, UrlModel> = core.serialization.object({
  urlString: core.serialization.property('url_string', core.serialization.string().optional()),
  scheme: core.serialization.string().optional(),
  hostname: core.serialization.string().optional(),
  port: core.serialization.number().optional(),
  path: core.serialization.string().optional(),
  queryString: core.serialization.property('query_string', core.serialization.string().optional()),
});
export const urlModelResponse = urlModel;
export const urlModelRequest = urlModel;

import * as core from '../../core';
import { UrlModel, urlModel } from './UrlModel';

/**
 * HTTP request details.

Spec: https://schema.ocsf.io/1.6.0/objects/http_request
 */
export interface HttpRequestModel {
  /** HTTP method (GET, POST, etc.) */
  httpMethod: string;
  /** OCSF URL object.

Spec: https://schema.ocsf.io/1.6.0/objects/url */
  url: UrlModel;
  /** User agent string */
  userAgent?: string;
  /** X-Forwarded-For header as a list */
  xForwardedFor?: string[];
}
/**
 * zurg schema for the HttpRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const httpRequestModel: core.serialization.Schema<any, HttpRequestModel> =
  core.serialization.object({
    httpMethod: core.serialization.property('http_method', core.serialization.string()),
    url: core.serialization.lazy(() => urlModel),
    userAgent: core.serialization.property('user_agent', core.serialization.string().optional()),
    xForwardedFor: core.serialization.property(
      'x_forwarded_for',
      core.serialization.list(core.serialization.string()).optional(),
    ),
  });
export const httpRequestModelResponse = httpRequestModel;
export const httpRequestModelRequest = httpRequestModel;

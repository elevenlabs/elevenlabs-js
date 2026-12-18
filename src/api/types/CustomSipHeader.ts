import * as core from '../../core';

/**
 * Custom SIP header for phone transfers with a static (validated) value.
 */
export interface CustomSipHeader {
  /** The SIP header name (e.g., 'X-Customer-ID') */
  key: string;
  /** The header value */
  value: string;
}
/**
 * zurg schema for the CustomSipHeader model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customSipHeader: core.serialization.Schema<any, CustomSipHeader> =
  core.serialization.object({
    key: core.serialization.string(),
    value: core.serialization.string(),
  });
export const customSipHeaderResponse = customSipHeader;
export const customSipHeaderRequest = customSipHeader;

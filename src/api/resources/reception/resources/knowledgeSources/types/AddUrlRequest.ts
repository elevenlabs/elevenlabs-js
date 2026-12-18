import * as core from '../../../../../../core';
import { AddUrlRequest } from '../client/requests/AddUrlRequest';

/**
 * A web page or site to learn from.
 */
export type { AddUrlRequest };
/**
 * zurg schema for the AddUrlRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addUrlRequest = core.serialization.object({
  url: core.serialization.string(),
  crawlEntireSite: core.serialization.property(
    'crawl_entire_site',
    core.serialization.boolean().optional(),
  ),
});
export const addUrlRequestResponse = addUrlRequest;
export const addUrlRequestRequest = addUrlRequest;

import * as core from '../../core';

export interface ListResponseMeta {
  total?: number;
  page?: number;
  pageSize?: number;
}
/**
 * zurg schema for the ListResponseMeta model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listResponseMeta: core.serialization.Schema<any, ListResponseMeta> =
  core.serialization.object({
    total: core.serialization.number().optional(),
    page: core.serialization.number().optional(),
    pageSize: core.serialization.property('page_size', core.serialization.number().optional()),
  });
export const listResponseMetaResponse = listResponseMeta;
export const listResponseMetaRequest = listResponseMeta;

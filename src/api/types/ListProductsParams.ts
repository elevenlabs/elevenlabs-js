import * as core from '../../core';
import {
  ListProductsParamsSmbToolType,
  listProductsParamsSmbToolType,
} from './ListProductsParamsSmbToolType';

export interface ListProductsParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: ListProductsParamsSmbToolType;
}
/**
 * zurg schema for the ListProductsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listProductsParams: core.serialization.Schema<any, ListProductsParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listProductsParamsSmbToolType).optional(),
    ),
  });
export const listProductsParamsResponse = listProductsParams;
export const listProductsParamsRequest = listProductsParams;

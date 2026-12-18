import * as core from '../../core';
import {
  ListAssetsParamsSmbToolType,
  listAssetsParamsSmbToolType,
} from './ListAssetsParamsSmbToolType';

export interface ListAssetsParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: ListAssetsParamsSmbToolType;
}
/**
 * zurg schema for the ListAssetsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listAssetsParams: core.serialization.Schema<any, ListAssetsParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listAssetsParamsSmbToolType).optional(),
    ),
  });
export const listAssetsParamsResponse = listAssetsParams;
export const listAssetsParamsRequest = listAssetsParams;

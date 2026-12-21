import * as core from '../../core';
import {
  OwnerListAssetsParamsSmbToolType,
  ownerListAssetsParamsSmbToolType,
} from './OwnerListAssetsParamsSmbToolType';

/**
 * Every owner-editable field, available hours included.
 */
export interface OwnerListAssetsParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: OwnerListAssetsParamsSmbToolType;
}
/**
 * zurg schema for the OwnerListAssetsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ownerListAssetsParams: core.serialization.Schema<any, OwnerListAssetsParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => ownerListAssetsParamsSmbToolType).optional(),
    ),
  });
export const ownerListAssetsParamsResponse = ownerListAssetsParams;
export const ownerListAssetsParamsRequest = ownerListAssetsParams;

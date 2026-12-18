import * as core from '../../core';
import {
  OwnerListProductsParamsSmbToolType,
  ownerListProductsParamsSmbToolType,
} from './OwnerListProductsParamsSmbToolType';

/**
 * Every owner-editable field, including what callers must not hear.
 */
export interface OwnerListProductsParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: OwnerListProductsParamsSmbToolType;
}
/**
 * zurg schema for the OwnerListProductsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ownerListProductsParams: core.serialization.Schema<any, OwnerListProductsParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => ownerListProductsParamsSmbToolType).optional(),
    ),
  });
export const ownerListProductsParamsResponse = ownerListProductsParams;
export const ownerListProductsParamsRequest = ownerListProductsParams;

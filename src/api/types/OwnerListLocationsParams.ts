import * as core from '../../core';
import {
  OwnerListLocationsParamsSmbToolType,
  ownerListLocationsParamsSmbToolType,
} from './OwnerListLocationsParamsSmbToolType';

/**
 * Every location, inactive ones included, with every owner-editable field.
 */
export interface OwnerListLocationsParams {
  smbToolType?: OwnerListLocationsParamsSmbToolType;
}
/**
 * zurg schema for the OwnerListLocationsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ownerListLocationsParams: core.serialization.Schema<any, OwnerListLocationsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => ownerListLocationsParamsSmbToolType).optional(),
    ),
  });
export const ownerListLocationsParamsResponse = ownerListLocationsParams;
export const ownerListLocationsParamsRequest = ownerListLocationsParams;

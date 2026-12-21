import * as core from '../../core';
import {
  OwnerListStaffParamsSmbToolType,
  ownerListStaffParamsSmbToolType,
} from './OwnerListStaffParamsSmbToolType';

/**
 * Every owner-editable field, working hours included.
 */
export interface OwnerListStaffParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: OwnerListStaffParamsSmbToolType;
}
/**
 * zurg schema for the OwnerListStaffParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ownerListStaffParams: core.serialization.Schema<any, OwnerListStaffParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => ownerListStaffParamsSmbToolType).optional(),
    ),
  });
export const ownerListStaffParamsResponse = ownerListStaffParams;
export const ownerListStaffParamsRequest = ownerListStaffParams;

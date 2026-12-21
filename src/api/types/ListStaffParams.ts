import * as core from '../../core';
import {
  ListStaffParamsSmbToolType,
  listStaffParamsSmbToolType,
} from './ListStaffParamsSmbToolType';

export interface ListStaffParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: ListStaffParamsSmbToolType;
}
/**
 * zurg schema for the ListStaffParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listStaffParams: core.serialization.Schema<any, ListStaffParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listStaffParamsSmbToolType).optional(),
    ),
  });
export const listStaffParamsResponse = listStaffParams;
export const listStaffParamsRequest = listStaffParams;

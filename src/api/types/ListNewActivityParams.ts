import * as core from '../../core';
import {
  ListNewActivityParamsSmbToolType,
  listNewActivityParamsSmbToolType,
} from './ListNewActivityParamsSmbToolType';

export interface ListNewActivityParams {
  smbToolType?: ListNewActivityParamsSmbToolType;
}
/**
 * zurg schema for the ListNewActivityParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listNewActivityParams: core.serialization.Schema<any, ListNewActivityParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listNewActivityParamsSmbToolType).optional(),
    ),
  });
export const listNewActivityParamsResponse = listNewActivityParams;
export const listNewActivityParamsRequest = listNewActivityParams;

import * as core from '../../core';
import {
  ListClientInteractionsParamsSmbToolType,
  listClientInteractionsParamsSmbToolType,
} from './ListClientInteractionsParamsSmbToolType';

export interface ListClientInteractionsParams {
  smbToolType?: ListClientInteractionsParamsSmbToolType;
}
/**
 * zurg schema for the ListClientInteractionsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listClientInteractionsParams: core.serialization.Schema<
  any,
  ListClientInteractionsParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => listClientInteractionsParamsSmbToolType).optional(),
  ),
});
export const listClientInteractionsParamsResponse = listClientInteractionsParams;
export const listClientInteractionsParamsRequest = listClientInteractionsParams;

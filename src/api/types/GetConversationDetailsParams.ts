import * as core from '../../core';
import {
  GetConversationDetailsParamsSmbToolType,
  getConversationDetailsParamsSmbToolType,
} from './GetConversationDetailsParamsSmbToolType';

export interface GetConversationDetailsParams {
  smbToolType?: GetConversationDetailsParamsSmbToolType;
}
/**
 * zurg schema for the GetConversationDetailsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getConversationDetailsParams: core.serialization.Schema<
  any,
  GetConversationDetailsParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => getConversationDetailsParamsSmbToolType).optional(),
  ),
});
export const getConversationDetailsParamsResponse = getConversationDetailsParams;
export const getConversationDetailsParamsRequest = getConversationDetailsParams;

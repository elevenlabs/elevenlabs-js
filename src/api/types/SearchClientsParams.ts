import * as core from '../../core';
import {
  SearchClientsParamsSmbToolType,
  searchClientsParamsSmbToolType,
} from './SearchClientsParamsSmbToolType';

/**
 * Search for clients by name, phone number, or email.
 */
export interface SearchClientsParams {
  smbToolType?: SearchClientsParamsSmbToolType;
}
/**
 * zurg schema for the SearchClientsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const searchClientsParams: core.serialization.Schema<any, SearchClientsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => searchClientsParamsSmbToolType).optional(),
    ),
  });
export const searchClientsParamsResponse = searchClientsParams;
export const searchClientsParamsRequest = searchClientsParams;

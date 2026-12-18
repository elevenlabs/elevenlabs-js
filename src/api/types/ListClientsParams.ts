import * as core from '../../core';
import {
  ListClientsParamsSmbToolType,
  listClientsParamsSmbToolType,
} from './ListClientsParamsSmbToolType';

/**
 * List clients ordered by most recently updated, with an optional limit.
 */
export interface ListClientsParams {
  smbToolType?: ListClientsParamsSmbToolType;
}
/**
 * zurg schema for the ListClientsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listClientsParams: core.serialization.Schema<any, ListClientsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listClientsParamsSmbToolType).optional(),
    ),
  });
export const listClientsParamsResponse = listClientsParams;
export const listClientsParamsRequest = listClientsParams;

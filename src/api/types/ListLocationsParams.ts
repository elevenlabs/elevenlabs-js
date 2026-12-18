import * as core from '../../core';
import {
  ListLocationsParamsSmbToolType,
  listLocationsParamsSmbToolType,
} from './ListLocationsParamsSmbToolType';

/**
 * Params + Reception-proxied ``run()`` for list_locations.
 */
export interface ListLocationsParams {
  smbToolType?: ListLocationsParamsSmbToolType;
}
/**
 * zurg schema for the ListLocationsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listLocationsParams: core.serialization.Schema<any, ListLocationsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listLocationsParamsSmbToolType).optional(),
    ),
  });
export const listLocationsParamsResponse = listLocationsParams;
export const listLocationsParamsRequest = listLocationsParams;

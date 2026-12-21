import * as core from '../../core';
import {
  ListServicesParamsSmbToolType,
  listServicesParamsSmbToolType,
} from './ListServicesParamsSmbToolType';

export interface ListServicesParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: ListServicesParamsSmbToolType;
}
/**
 * zurg schema for the ListServicesParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listServicesParams: core.serialization.Schema<any, ListServicesParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listServicesParamsSmbToolType).optional(),
    ),
  });
export const listServicesParamsResponse = listServicesParams;
export const listServicesParamsRequest = listServicesParams;

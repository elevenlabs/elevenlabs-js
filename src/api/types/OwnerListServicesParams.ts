import * as core from '../../core';
import {
  OwnerListServicesParamsSmbToolType,
  ownerListServicesParamsSmbToolType,
} from './OwnerListServicesParamsSmbToolType';

/**
 * Every owner-editable field, including what callers must not hear.
 */
export interface OwnerListServicesParams {
  listKwargs?: Record<string, unknown>;
  smbToolType?: OwnerListServicesParamsSmbToolType;
}
/**
 * zurg schema for the OwnerListServicesParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const ownerListServicesParams: core.serialization.Schema<any, OwnerListServicesParams> =
  core.serialization.object({
    listKwargs: core.serialization.property(
      'list_kwargs',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => ownerListServicesParamsSmbToolType).optional(),
    ),
  });
export const ownerListServicesParamsResponse = ownerListServicesParams;
export const ownerListServicesParamsRequest = ownerListServicesParams;

import * as core from '../../core';
import {
  SubmitBusinessInfoParamsSmbToolType,
  submitBusinessInfoParamsSmbToolType,
} from './SubmitBusinessInfoParamsSmbToolType';

/**
 * Finalize the onboarding interview: create a text knowledge source and mark done.
 */
export interface SubmitBusinessInfoParams {
  smbToolType?: SubmitBusinessInfoParamsSmbToolType;
}
/**
 * zurg schema for the SubmitBusinessInfoParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const submitBusinessInfoParams: core.serialization.Schema<any, SubmitBusinessInfoParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => submitBusinessInfoParamsSmbToolType).optional(),
    ),
  });
export const submitBusinessInfoParamsResponse = submitBusinessInfoParams;
export const submitBusinessInfoParamsRequest = submitBusinessInfoParams;

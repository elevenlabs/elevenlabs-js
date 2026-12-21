import * as core from '../../core';
import {
  MarkActivityReadParamsSmbToolType,
  markActivityReadParamsSmbToolType,
} from './MarkActivityReadParamsSmbToolType';

export interface MarkActivityReadParams {
  smbToolType?: MarkActivityReadParamsSmbToolType;
}
/**
 * zurg schema for the MarkActivityReadParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const markActivityReadParams: core.serialization.Schema<any, MarkActivityReadParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => markActivityReadParamsSmbToolType).optional(),
    ),
  });
export const markActivityReadParamsResponse = markActivityReadParams;
export const markActivityReadParamsRequest = markActivityReadParams;

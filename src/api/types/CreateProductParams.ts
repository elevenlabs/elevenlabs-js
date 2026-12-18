import * as core from '../../core';
import {
  CreateProductParamsSmbToolType,
  createProductParamsSmbToolType,
} from './CreateProductParamsSmbToolType';

export interface CreateProductParams {
  smbToolType?: CreateProductParamsSmbToolType;
}
/**
 * zurg schema for the CreateProductParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createProductParams: core.serialization.Schema<any, CreateProductParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => createProductParamsSmbToolType).optional(),
    ),
  });
export const createProductParamsResponse = createProductParams;
export const createProductParamsRequest = createProductParams;

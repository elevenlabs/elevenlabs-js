import * as core from '../../core';
import {
  CreateProductQuoteRequestParamsSmbToolType,
  createProductQuoteRequestParamsSmbToolType,
} from './CreateProductQuoteRequestParamsSmbToolType';

export interface CreateProductQuoteRequestParams {
  smbToolType?: CreateProductQuoteRequestParamsSmbToolType;
}
/**
 * zurg schema for the CreateProductQuoteRequestParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createProductQuoteRequestParams: core.serialization.Schema<
  any,
  CreateProductQuoteRequestParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => createProductQuoteRequestParamsSmbToolType).optional(),
  ),
});
export const createProductQuoteRequestParamsResponse = createProductQuoteRequestParams;
export const createProductQuoteRequestParamsRequest = createProductQuoteRequestParams;

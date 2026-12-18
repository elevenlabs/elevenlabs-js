import * as core from '../../core';
import {
  CreateServiceQuoteRequestParamsSmbToolType,
  createServiceQuoteRequestParamsSmbToolType,
} from './CreateServiceQuoteRequestParamsSmbToolType';

export interface CreateServiceQuoteRequestParams {
  smbToolType?: CreateServiceQuoteRequestParamsSmbToolType;
}
/**
 * zurg schema for the CreateServiceQuoteRequestParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createServiceQuoteRequestParams: core.serialization.Schema<
  any,
  CreateServiceQuoteRequestParams
> = core.serialization.object({
  smbToolType: core.serialization.property(
    'smb_tool_type',
    core.serialization.lazy(() => createServiceQuoteRequestParamsSmbToolType).optional(),
  ),
});
export const createServiceQuoteRequestParamsResponse = createServiceQuoteRequestParams;
export const createServiceQuoteRequestParamsRequest = createServiceQuoteRequestParams;

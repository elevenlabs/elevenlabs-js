import * as core from '../../core';
import {
  SendCustomEmailParamsSmbToolType,
  sendCustomEmailParamsSmbToolType,
} from './SendCustomEmailParamsSmbToolType';

export interface SendCustomEmailParams {
  smbToolType?: SendCustomEmailParamsSmbToolType;
}
/**
 * zurg schema for the SendCustomEmailParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sendCustomEmailParams: core.serialization.Schema<any, SendCustomEmailParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => sendCustomEmailParamsSmbToolType).optional(),
    ),
  });
export const sendCustomEmailParamsResponse = sendCustomEmailParams;
export const sendCustomEmailParamsRequest = sendCustomEmailParams;

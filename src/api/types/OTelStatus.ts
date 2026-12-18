import * as core from '../../core';

export interface OTelStatus {
  code: number;
  message?: string;
}
/**
 * zurg schema for the OTelStatus model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelStatus: core.serialization.Schema<any, OTelStatus> = core.serialization.object({
  code: core.serialization.number(),
  message: core.serialization.string().optional(),
});
export const oTelStatusResponse = oTelStatus;
export const oTelStatusRequest = oTelStatus;

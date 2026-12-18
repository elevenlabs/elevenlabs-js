import * as core from '../../core';

/**
 * Device information.

Spec: https://schema.ocsf.io/1.6.0/objects/device
 */
export interface DeviceModel {
  /** IP address */
  ip?: string;
  /** Device hostname */
  hostname?: string;
  /** Device type ID (99 = Unknown) */
  typeId?: number;
}
/**
 * zurg schema for the DeviceModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const deviceModel: core.serialization.Schema<any, DeviceModel> = core.serialization.object({
  ip: core.serialization.string().optional(),
  hostname: core.serialization.string().optional(),
  typeId: core.serialization.property('type_id', core.serialization.number().optional()),
});
export const deviceModelResponse = deviceModel;
export const deviceModelRequest = deviceModel;

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deviceModelRequest, deviceModelResponse } from '../../api/types/DeviceModel';

export const DeviceModel: core.serialization.Schema<DeviceModel.Raw, ElevenLabs.DeviceModel> =
  deviceModelResponse;

export declare namespace DeviceModel {
  export interface Raw {
    ip?: string | null;
    hostname?: string | null;
    type_id?: number | null;
  }
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { vadConfigRequest, vadConfigResponse } from '../../api/types/VadConfig';

export const VadConfig: core.serialization.Schema<VadConfig.Raw, ElevenLabs.VadConfig> =
  vadConfigResponse;

export declare namespace VadConfig {
  export interface Raw {}
}

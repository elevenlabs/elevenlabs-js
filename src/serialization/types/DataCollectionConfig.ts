import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionConfigRequest,
  dataCollectionConfigResponse,
} from '../../api/types/DataCollectionConfig';

export const DataCollectionConfig: core.serialization.Schema<
  DataCollectionConfig.Raw,
  ElevenLabs.DataCollectionConfig
> = dataCollectionConfigResponse;

export declare namespace DataCollectionConfig {
  export interface Raw {
    callback_time?: string | null;
    redirect_phone_number?: string | null;
    stop?: string | null;
    mappings?: Record<string, string> | null;
  }
}

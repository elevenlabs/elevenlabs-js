import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  watermarkDetailsRequest,
  watermarkDetailsResponse,
} from '../../api/types/WatermarkDetails';

export const WatermarkDetails: core.serialization.Schema<
  WatermarkDetails.Raw,
  ElevenLabs.WatermarkDetails
> = watermarkDetailsResponse;

export declare namespace WatermarkDetails {
  export interface Raw {
    product?: string | null;
    model?: string | null;
    generated_at?: string | null;
    unique_id?: string | null;
  }
}

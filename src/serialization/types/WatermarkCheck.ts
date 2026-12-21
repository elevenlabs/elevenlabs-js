import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { watermarkCheckRequest, watermarkCheckResponse } from '../../api/types/WatermarkCheck';
import type { WatermarkDetails } from './WatermarkDetails';

export const WatermarkCheck: core.serialization.Schema<
  WatermarkCheck.Raw,
  ElevenLabs.WatermarkCheck
> = watermarkCheckResponse;

export declare namespace WatermarkCheck {
  export interface Raw {
    is_detected: boolean;
    details: WatermarkDetails.Raw | null;
  }
}

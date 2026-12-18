import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  regionalProcessingSurchargeInfoRequest,
  regionalProcessingSurchargeInfoResponse,
} from '../../api/types/RegionalProcessingSurchargeInfo';

export const RegionalProcessingSurchargeInfo: core.serialization.Schema<
  RegionalProcessingSurchargeInfo.Raw,
  ElevenLabs.RegionalProcessingSurchargeInfo
> = regionalProcessingSurchargeInfoResponse;

export declare namespace RegionalProcessingSurchargeInfo {
  export interface Raw {
    multiplier: number;
  }
}

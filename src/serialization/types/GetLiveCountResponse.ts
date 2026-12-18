import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getLiveCountResponseRequest,
  getLiveCountResponseResponse,
} from '../../api/types/GetLiveCountResponse';

export const GetLiveCountResponse: core.serialization.Schema<
  GetLiveCountResponse.Raw,
  ElevenLabs.GetLiveCountResponse
> = getLiveCountResponseResponse;

export declare namespace GetLiveCountResponse {
  export interface Raw {
    count: number;
  }
}

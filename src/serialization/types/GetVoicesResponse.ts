import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getVoicesResponseRequest,
  getVoicesResponseResponse,
} from '../../api/types/GetVoicesResponse';
import type { Voice } from './Voice';

export const GetVoicesResponse: core.serialization.Schema<
  GetVoicesResponse.Raw,
  ElevenLabs.GetVoicesResponse
> = getVoicesResponseResponse;

export declare namespace GetVoicesResponse {
  export interface Raw {
    voices: Voice.Raw[];
  }
}

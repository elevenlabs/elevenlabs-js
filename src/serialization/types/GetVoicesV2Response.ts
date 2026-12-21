import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getVoicesV2ResponseRequest,
  getVoicesV2ResponseResponse,
} from '../../api/types/GetVoicesV2Response';
import type { Voice } from './Voice';

export const GetVoicesV2Response: core.serialization.Schema<
  GetVoicesV2Response.Raw,
  ElevenLabs.GetVoicesV2Response
> = getVoicesV2ResponseResponse;

export declare namespace GetVoicesV2Response {
  export interface Raw {
    voices: Voice.Raw[];
    has_more: boolean;
    total_count: number;
    next_page_token?: string | null;
  }
}

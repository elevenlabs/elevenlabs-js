import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sendTextMultiRequest, sendTextMultiResponse } from '../../api/types/SendTextMulti';

export const SendTextMulti: core.serialization.Schema<SendTextMulti.Raw, ElevenLabs.SendTextMulti> =
  sendTextMultiResponse;

export declare namespace SendTextMulti {
  export interface Raw {
    text: string;
    context_id?: string | null;
    flush?: boolean | null;
  }
}

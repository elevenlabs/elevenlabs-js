import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { quoteInfoRequest, quoteInfoResponse } from '../../api/types/QuoteInfo';

export const QuoteInfo: core.serialization.Schema<QuoteInfo.Raw, ElevenLabs.QuoteInfo> =
  quoteInfoResponse;

export declare namespace QuoteInfo {
  export interface Raw {
    amount_usd: number;
  }
}

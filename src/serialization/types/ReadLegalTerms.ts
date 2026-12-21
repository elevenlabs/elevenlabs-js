import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { readLegalTermsRequest, readLegalTermsResponse } from '../../api/types/ReadLegalTerms';

export const ReadLegalTerms: core.serialization.Schema<
  ReadLegalTerms.Raw,
  ElevenLabs.ReadLegalTerms
> = readLegalTermsResponse;

export declare namespace ReadLegalTerms {
  export interface Raw {
    terms?: string | null;
    start_date?: string | null;
    end_date?: string | null;
  }
}

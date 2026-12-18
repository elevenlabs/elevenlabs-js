import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { responseFilterRequest, responseFilterResponse } from '../../api/types/ResponseFilter';
import type { ResponseFilterContentType } from './ResponseFilterContentType';
import type { ResponseFilterMode } from './ResponseFilterMode';

export const ResponseFilter: core.serialization.Schema<
  ResponseFilter.Raw,
  ElevenLabs.ResponseFilter
> = responseFilterResponse;

export declare namespace ResponseFilter {
  export interface Raw {
    mode?: ResponseFilterMode.Raw | null;
    filters?: string[] | null;
    content_type?: ResponseFilterContentType.Raw | null;
  }
}

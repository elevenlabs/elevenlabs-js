import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { urlModelRequest, urlModelResponse } from '../../api/types/UrlModel';

export const UrlModel: core.serialization.Schema<UrlModel.Raw, ElevenLabs.UrlModel> =
  urlModelResponse;

export declare namespace UrlModel {
  export interface Raw {
    url_string?: string | null;
    scheme?: string | null;
    hostname?: string | null;
    port?: number | null;
    path?: string | null;
    query_string?: string | null;
  }
}

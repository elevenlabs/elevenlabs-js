import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  httpRequestModelRequest,
  httpRequestModelResponse,
} from '../../api/types/HttpRequestModel';
import type { UrlModel } from './UrlModel';

export const HttpRequestModel: core.serialization.Schema<
  HttpRequestModel.Raw,
  ElevenLabs.HttpRequestModel
> = httpRequestModelResponse;

export declare namespace HttpRequestModel {
  export interface Raw {
    http_method: string;
    url: UrlModel.Raw;
    user_agent?: string | null;
    x_forwarded_for?: string[] | null;
  }
}

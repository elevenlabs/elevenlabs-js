import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  additionalFormatResponseModelRequest,
  additionalFormatResponseModelResponse,
} from '../../api/types/AdditionalFormatResponseModel';

export const AdditionalFormatResponseModel: core.serialization.Schema<
  AdditionalFormatResponseModel.Raw,
  ElevenLabs.AdditionalFormatResponseModel
> = additionalFormatResponseModelResponse;

export declare namespace AdditionalFormatResponseModel {
  export interface Raw {
    requested_format: string;
    file_extension: string;
    content_type: string;
    is_base64_encoded: boolean;
    content: string;
  }
}

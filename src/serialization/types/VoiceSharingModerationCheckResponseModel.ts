import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceSharingModerationCheckResponseModelRequest,
  voiceSharingModerationCheckResponseModelResponse,
} from '../../api/types/VoiceSharingModerationCheckResponseModel';

export const VoiceSharingModerationCheckResponseModel: core.serialization.Schema<
  VoiceSharingModerationCheckResponseModel.Raw,
  ElevenLabs.VoiceSharingModerationCheckResponseModel
> = voiceSharingModerationCheckResponseModelResponse;

export declare namespace VoiceSharingModerationCheckResponseModel {
  export interface Raw {
    date_checked_unix?: number | null;
    name_value?: string | null;
    name_check?: boolean | null;
    description_value?: string | null;
    description_check?: boolean | null;
    sample_ids?: string[] | null;
    sample_checks?: number[] | null;
    captcha_ids?: string[] | null;
    captcha_checks?: number[] | null;
  }
}

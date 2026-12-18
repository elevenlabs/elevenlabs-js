import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  moderationStatusResponseModelRequest,
  moderationStatusResponseModelResponse,
} from '../../api/types/ModerationStatusResponseModel';
import type { ModerationStatusResponseModelSafetyStatus } from './ModerationStatusResponseModelSafetyStatus';
import type { ModerationStatusResponseModelWarningStatus } from './ModerationStatusResponseModelWarningStatus';

export const ModerationStatusResponseModel: core.serialization.Schema<
  ModerationStatusResponseModel.Raw,
  ElevenLabs.ModerationStatusResponseModel
> = moderationStatusResponseModelResponse;

export declare namespace ModerationStatusResponseModel {
  export interface Raw {
    is_in_probation: boolean;
    enterprise_check_nogo_voice: boolean;
    enterprise_check_block_nogo_voice: boolean;
    never_live_moderate: boolean;
    nogo_voice_similar_voice_upload_count: number;
    enterprise_background_moderation_enabled: boolean;
    is_ivc_captcha_required: boolean;
    safety_status?: ModerationStatusResponseModelSafetyStatus.Raw | null;
    warning_status?: ModerationStatusResponseModelWarningStatus.Raw | null;
    on_watchlist: boolean;
  }
}

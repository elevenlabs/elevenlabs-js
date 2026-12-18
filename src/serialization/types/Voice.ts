import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceRequest, voiceResponse } from '../../api/types/Voice';
import type { Category } from './Category';
import type { FineTuningResponse } from './FineTuningResponse';
import type { VerifiedVoiceLanguageResponseModel } from './VerifiedVoiceLanguageResponseModel';
import type { VoiceLabellingStatus } from './VoiceLabellingStatus';
import type { VoiceRecordingQuality } from './VoiceRecordingQuality';
import type { VoiceSafetyControl } from './VoiceSafetyControl';
import type { VoiceSample } from './VoiceSample';
import type { VoiceSettings } from './VoiceSettings';
import type { VoiceSharingResponse } from './VoiceSharingResponse';
import type { VoiceVerificationResponse } from './VoiceVerificationResponse';

export const Voice: core.serialization.Schema<Voice.Raw, ElevenLabs.Voice> = voiceResponse;

export declare namespace Voice {
  export interface Raw {
    voice_id: string;
    name?: string | null;
    samples?: VoiceSample.Raw[] | null;
    category?: Category.Raw | null;
    fine_tuning?: FineTuningResponse.Raw | null;
    labels?: Record<string, string> | null;
    description?: string | null;
    preview_url?: string | null;
    available_for_tiers?: string[] | null;
    settings?: VoiceSettings.Raw | null;
    sharing?: VoiceSharingResponse.Raw | null;
    high_quality_base_model_ids?: string[] | null;
    verified_languages?: VerifiedVoiceLanguageResponseModel.Raw[] | null;
    collection_ids?: string[] | null;
    safety_control?: VoiceSafetyControl.Raw | null;
    voice_verification?: VoiceVerificationResponse.Raw | null;
    permission_on_resource?: string | null;
    is_owner?: boolean | null;
    is_legacy?: boolean | null;
    is_mixed?: boolean | null;
    favorited_at_unix?: number | null;
    created_at_unix?: number | null;
    is_bookmarked?: boolean | null;
    recording_quality?: VoiceRecordingQuality.Raw | null;
    labelling_status?: VoiceLabellingStatus.Raw | null;
    recording_quality_reason?: string | null;
  }
}

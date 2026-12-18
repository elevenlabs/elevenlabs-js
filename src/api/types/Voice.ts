import * as core from '../../core';
import { VoiceSample, voiceSample } from './VoiceSample';
import { Category, category } from './Category';
import { FineTuningResponse, fineTuningResponse } from './FineTuningResponse';
import { VoiceSettings, voiceSettings } from './VoiceSettings';
import { VoiceSharingResponse, voiceSharingResponse } from './VoiceSharingResponse';
import {
  VerifiedVoiceLanguageResponseModel,
  verifiedVoiceLanguageResponseModel,
} from './VerifiedVoiceLanguageResponseModel';
import { VoiceSafetyControl, voiceSafetyControl } from './VoiceSafetyControl';
import { VoiceVerificationResponse, voiceVerificationResponse } from './VoiceVerificationResponse';
import { VoiceRecordingQuality, voiceRecordingQuality } from './VoiceRecordingQuality';
import { VoiceLabellingStatus, voiceLabellingStatus } from './VoiceLabellingStatus';

export interface Voice {
  /** The ID of the voice. */
  voiceId: string;
  /** The name of the voice. */
  name?: string;
  /** List of samples associated with the voice. */
  samples?: VoiceSample[];
  /** The category of the voice. */
  category?: Category;
  /** Fine-tuning information for the voice. */
  fineTuning?: FineTuningResponse;
  /** Labels associated with the voice. */
  labels?: Record<string, string>;
  /** The description of the voice. */
  description?: string;
  /** The preview URL of the voice. */
  previewUrl?: string;
  /** The tiers the voice is available for. */
  availableForTiers?: string[];
  /** The settings of the voice. */
  settings?: VoiceSettings;
  /** The sharing information of the voice. */
  sharing?: VoiceSharingResponse;
  /** The base model IDs for high-quality voices. */
  highQualityBaseModelIds?: string[];
  /** The verified languages of the voice. */
  verifiedLanguages?: VerifiedVoiceLanguageResponseModel[];
  /** The IDs of collections this voice belongs to. */
  collectionIds?: string[];
  /** The safety controls of the voice. */
  safetyControl?: VoiceSafetyControl;
  /** The voice verification of the voice. */
  voiceVerification?: VoiceVerificationResponse;
  /** The permission on the resource of the voice. */
  permissionOnResource?: string;
  /** Whether the voice is owned by the user. */
  isOwner?: boolean;
  /** Whether the voice is legacy. */
  isLegacy?: boolean;
  /** Whether the voice is mixed. */
  isMixed?: boolean;
  /** Timestamp when the voice was marked as favorite in Unix time. */
  favoritedAtUnix?: number;
  /** The creation time of the voice in Unix time. */
  createdAtUnix?: number;
  /** Whether the voice is bookmarked by the current user. Only relevant for community (library-copied) voices. */
  isBookmarked?: boolean;
  /** The recording quality of the voice as determined by the review pipeline. */
  recordingQuality?: VoiceRecordingQuality;
  /** The review pipeline status of the voice. */
  labellingStatus?: VoiceLabellingStatus;
  /** The reason for the recording quality assessment, as determined by the review pipeline. */
  recordingQualityReason?: string;
}
/**
 * zurg schema for the Voice model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voice: core.serialization.Schema<any, Voice> = core.serialization.object({
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  name: core.serialization.string().optional(),
  samples: core.serialization.list(core.serialization.lazy(() => voiceSample)).optional(),
  category: core.serialization.lazy(() => category).optional(),
  fineTuning: core.serialization.property(
    'fine_tuning',
    core.serialization.lazy(() => fineTuningResponse).optional(),
  ),
  labels: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  description: core.serialization.string().optional(),
  previewUrl: core.serialization.property('preview_url', core.serialization.string().optional()),
  availableForTiers: core.serialization.property(
    'available_for_tiers',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  settings: core.serialization.lazy(() => voiceSettings).optional(),
  sharing: core.serialization.lazy(() => voiceSharingResponse).optional(),
  highQualityBaseModelIds: core.serialization.property(
    'high_quality_base_model_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  verifiedLanguages: core.serialization.property(
    'verified_languages',
    core.serialization
      .list(core.serialization.lazy(() => verifiedVoiceLanguageResponseModel))
      .optional(),
  ),
  collectionIds: core.serialization.property(
    'collection_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  safetyControl: core.serialization.property(
    'safety_control',
    core.serialization.lazy(() => voiceSafetyControl).optional(),
  ),
  voiceVerification: core.serialization.property(
    'voice_verification',
    core.serialization.lazy(() => voiceVerificationResponse).optional(),
  ),
  permissionOnResource: core.serialization.property(
    'permission_on_resource',
    core.serialization.string().optional(),
  ),
  isOwner: core.serialization.property('is_owner', core.serialization.boolean().optional()),
  isLegacy: core.serialization.property('is_legacy', core.serialization.boolean().optional()),
  isMixed: core.serialization.property('is_mixed', core.serialization.boolean().optional()),
  favoritedAtUnix: core.serialization.property(
    'favorited_at_unix',
    core.serialization.number().optional(),
  ),
  createdAtUnix: core.serialization.property(
    'created_at_unix',
    core.serialization.number().optional(),
  ),
  isBookmarked: core.serialization.property(
    'is_bookmarked',
    core.serialization.boolean().optional(),
  ),
  recordingQuality: core.serialization.property(
    'recording_quality',
    core.serialization.lazy(() => voiceRecordingQuality).optional(),
  ),
  labellingStatus: core.serialization.property(
    'labelling_status',
    core.serialization.lazy(() => voiceLabellingStatus).optional(),
  ),
  recordingQualityReason: core.serialization.property(
    'recording_quality_reason',
    core.serialization.string().optional(),
  ),
});
export const voiceResponse = voice;
export const voiceRequest = voice;

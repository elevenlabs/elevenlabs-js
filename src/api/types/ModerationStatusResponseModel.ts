import * as core from '../../core';
import {
  ModerationStatusResponseModelSafetyStatus,
  moderationStatusResponseModelSafetyStatus,
} from './ModerationStatusResponseModelSafetyStatus';
import {
  ModerationStatusResponseModelWarningStatus,
  moderationStatusResponseModelWarningStatus,
} from './ModerationStatusResponseModelWarningStatus';

export interface ModerationStatusResponseModel {
  /** Whether the user is in probation. */
  isInProbation: boolean;
  /** Whether the user's enterprise check nogo voice is enabled. */
  enterpriseCheckNogoVoice: boolean;
  /** Whether the user's enterprise check block nogo voice is enabled. */
  enterpriseCheckBlockNogoVoice: boolean;
  /** Whether the user's never live moderate is enabled. */
  neverLiveModerate: boolean;
  /** The number of similar voice uploads that have been blocked. */
  nogoVoiceSimilarVoiceUploadCount: number;
  /** Whether the user's enterprise background moderation is enabled. */
  enterpriseBackgroundModerationEnabled: boolean;
  /** Whether captcha is required when creating IVCs. */
  isIvcCaptchaRequired: boolean;
  /** The safety status of the user. */
  safetyStatus?: ModerationStatusResponseModelSafetyStatus;
  /** The warning status of the user. */
  warningStatus?: ModerationStatusResponseModelWarningStatus;
  /** Whether the user is on the watchlist. */
  onWatchlist: boolean;
}
/**
 * zurg schema for the ModerationStatusResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const moderationStatusResponseModel: core.serialization.Schema<
  any,
  ModerationStatusResponseModel
> = core.serialization.object({
  isInProbation: core.serialization.property('is_in_probation', core.serialization.boolean()),
  enterpriseCheckNogoVoice: core.serialization.property(
    'enterprise_check_nogo_voice',
    core.serialization.boolean(),
  ),
  enterpriseCheckBlockNogoVoice: core.serialization.property(
    'enterprise_check_block_nogo_voice',
    core.serialization.boolean(),
  ),
  neverLiveModerate: core.serialization.property(
    'never_live_moderate',
    core.serialization.boolean(),
  ),
  nogoVoiceSimilarVoiceUploadCount: core.serialization.property(
    'nogo_voice_similar_voice_upload_count',
    core.serialization.number(),
  ),
  enterpriseBackgroundModerationEnabled: core.serialization.property(
    'enterprise_background_moderation_enabled',
    core.serialization.boolean(),
  ),
  isIvcCaptchaRequired: core.serialization.property(
    'is_ivc_captcha_required',
    core.serialization.boolean(),
  ),
  safetyStatus: core.serialization.property(
    'safety_status',
    core.serialization.lazy(() => moderationStatusResponseModelSafetyStatus).optional(),
  ),
  warningStatus: core.serialization.property(
    'warning_status',
    core.serialization.lazy(() => moderationStatusResponseModelWarningStatus).optional(),
  ),
  onWatchlist: core.serialization.property('on_watchlist', core.serialization.boolean()),
});
export const moderationStatusResponseModelResponse = moderationStatusResponseModel;
export const moderationStatusResponseModelRequest = moderationStatusResponseModel;

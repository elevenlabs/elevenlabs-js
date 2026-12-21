import * as core from '../../core';
import { VoiceSharingState, voiceSharingState } from './VoiceSharingState';
import {
  VoiceSharingResponseCategory,
  voiceSharingResponseCategory,
} from './VoiceSharingResponseCategory';
import { ReviewStatus, reviewStatus } from './ReviewStatus';
import {
  VoiceSharingModerationCheckResponseModel,
  voiceSharingModerationCheckResponseModel,
} from './VoiceSharingModerationCheckResponseModel';
import {
  ReaderResourceResponseModel,
  readerResourceResponseModel,
} from './ReaderResourceResponseModel';

export interface VoiceSharingResponse {
  /** The status of the voice sharing. */
  status?: VoiceSharingState;
  /** The sample ID of the history item. */
  historyItemSampleId?: string;
  /** The Unix time, in seconds, at which the voice was shared. */
  dateUnix?: number;
  /** A list of whitelisted emails. */
  whitelistedEmails?: string[];
  /** The ID of the public owner. */
  publicOwnerId?: string;
  /** The ID of the original voice. */
  originalVoiceId?: string;
  /** Whether financial rewards are enabled. */
  financialRewardsEnabled?: boolean;
  /** Whether free users are allowed. */
  freeUsersAllowed?: boolean;
  /** Whether live moderation is enabled. */
  liveModerationEnabled?: boolean;
  /** The rate of the voice sharing. */
  rate?: number;
  /** The rate of the voice sharing in USD per 1000 credits. */
  fiatRate?: number;
  /** The notice period of the voice sharing. */
  noticePeriod?: number;
  /** The Unix time, in seconds, at which users who added the voice from the Voice Library lose access to it. */
  disableAtUnix?: number;
  /** Whether voice mixing is allowed. */
  voiceMixingAllowed?: boolean;
  /** Whether the voice is featured. */
  featured?: boolean;
  /** The category of the voice. */
  category?: VoiceSharingResponseCategory;
  /** Whether the reader app is enabled. */
  readerAppEnabled?: boolean;
  /** The image URL of the voice. */
  imageUrl?: string;
  /** The ban reason of the voice. */
  banReason?: string;
  /** The number of likes on the voice. */
  likedByCount?: number;
  /** The number of clones on the voice. */
  clonedByCount?: number;
  /** The name of the voice. */
  name?: string;
  /** The description of the voice. */
  description?: string;
  /** The labels of the voice. */
  labels?: Record<string, string>;
  /** The review status of the voice. */
  reviewStatus?: ReviewStatus;
  /** The review message of the voice. */
  reviewMessage?: string;
  /** Whether the voice is enabled in the library. */
  enabledInLibrary?: boolean;
  /** The Instagram username of the voice. */
  instagramUsername?: string;
  /** The Twitter/X username of the voice. */
  twitterUsername?: string;
  /** The YouTube username of the voice. */
  youtubeUsername?: string;
  /** The TikTok username of the voice. */
  tiktokUsername?: string;
  /** The moderation check of the voice. */
  moderationCheck?: VoiceSharingModerationCheckResponseModel;
  /** The reader restricted on of the voice. */
  readerRestrictedOn?: ReaderResourceResponseModel[];
}
/**
 * zurg schema for the VoiceSharingResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSharingResponse: core.serialization.Schema<any, VoiceSharingResponse> =
  core.serialization.object({
    status: core.serialization.lazy(() => voiceSharingState).optional(),
    historyItemSampleId: core.serialization.property(
      'history_item_sample_id',
      core.serialization.string().optional(),
    ),
    dateUnix: core.serialization.property('date_unix', core.serialization.number().optional()),
    whitelistedEmails: core.serialization.property(
      'whitelisted_emails',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    publicOwnerId: core.serialization.property(
      'public_owner_id',
      core.serialization.string().optional(),
    ),
    originalVoiceId: core.serialization.property(
      'original_voice_id',
      core.serialization.string().optional(),
    ),
    financialRewardsEnabled: core.serialization.property(
      'financial_rewards_enabled',
      core.serialization.boolean().optional(),
    ),
    freeUsersAllowed: core.serialization.property(
      'free_users_allowed',
      core.serialization.boolean().optional(),
    ),
    liveModerationEnabled: core.serialization.property(
      'live_moderation_enabled',
      core.serialization.boolean().optional(),
    ),
    rate: core.serialization.number().optional(),
    fiatRate: core.serialization.property('fiat_rate', core.serialization.number().optional()),
    noticePeriod: core.serialization.property(
      'notice_period',
      core.serialization.number().optional(),
    ),
    disableAtUnix: core.serialization.property(
      'disable_at_unix',
      core.serialization.number().optional(),
    ),
    voiceMixingAllowed: core.serialization.property(
      'voice_mixing_allowed',
      core.serialization.boolean().optional(),
    ),
    featured: core.serialization.boolean().optional(),
    category: core.serialization.lazy(() => voiceSharingResponseCategory).optional(),
    readerAppEnabled: core.serialization.property(
      'reader_app_enabled',
      core.serialization.boolean().optional(),
    ),
    imageUrl: core.serialization.property('image_url', core.serialization.string().optional()),
    banReason: core.serialization.property('ban_reason', core.serialization.string().optional()),
    likedByCount: core.serialization.property(
      'liked_by_count',
      core.serialization.number().optional(),
    ),
    clonedByCount: core.serialization.property(
      'cloned_by_count',
      core.serialization.number().optional(),
    ),
    name: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    labels: core.serialization
      .record(core.serialization.string(), core.serialization.string())
      .optional(),
    reviewStatus: core.serialization.property(
      'review_status',
      core.serialization.lazy(() => reviewStatus).optional(),
    ),
    reviewMessage: core.serialization.property(
      'review_message',
      core.serialization.string().optional(),
    ),
    enabledInLibrary: core.serialization.property(
      'enabled_in_library',
      core.serialization.boolean().optional(),
    ),
    instagramUsername: core.serialization.property(
      'instagram_username',
      core.serialization.string().optional(),
    ),
    twitterUsername: core.serialization.property(
      'twitter_username',
      core.serialization.string().optional(),
    ),
    youtubeUsername: core.serialization.property(
      'youtube_username',
      core.serialization.string().optional(),
    ),
    tiktokUsername: core.serialization.property(
      'tiktok_username',
      core.serialization.string().optional(),
    ),
    moderationCheck: core.serialization.property(
      'moderation_check',
      core.serialization.lazy(() => voiceSharingModerationCheckResponseModel).optional(),
    ),
    readerRestrictedOn: core.serialization.property(
      'reader_restricted_on',
      core.serialization
        .list(core.serialization.lazy(() => readerResourceResponseModel))
        .optional(),
    ),
  });
export const voiceSharingResponseResponse = voiceSharingResponse;
export const voiceSharingResponseRequest = voiceSharingResponse;

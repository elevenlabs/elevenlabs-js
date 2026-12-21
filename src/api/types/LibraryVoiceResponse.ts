import * as core from '../../core';
import {
  LibraryVoiceResponseCategory,
  libraryVoiceResponseCategory,
} from './LibraryVoiceResponseCategory';
import {
  VerifiedVoiceLanguageResponseModel,
  verifiedVoiceLanguageResponseModel,
} from './VerifiedVoiceLanguageResponseModel';
import {
  LibraryVoiceResponseAddBlockedReason,
  libraryVoiceResponseAddBlockedReason,
} from './LibraryVoiceResponseAddBlockedReason';

export interface LibraryVoiceResponse {
  /** The public owner id of the voice. */
  publicOwnerId: string;
  /** The id of the voice. */
  voiceId: string;
  /** The date the voice was added to the library in Unix time. */
  dateUnix: number;
  /** The name of the voice. */
  name: string;
  /** The accent of the voice. */
  accent: string;
  /** The gender of the voice. */
  gender: string;
  /** The age of the voice. */
  age: string;
  /** The descriptive of the voice. */
  descriptive: string;
  /** The use case of the voice. */
  useCase: string;
  /** The category of the voice. */
  category: LibraryVoiceResponseCategory;
  /** The language of the voice. */
  language?: string;
  /** The locale of the voice. */
  locale?: string;
  /** The description of the voice. */
  description?: string;
  /** The preview URL of the voice. */
  previewUrl?: string;
  /** The usage character count of the voice in the last year. */
  usageCharacterCount1Y: number;
  /** The usage character count of the voice in the last 7 days. */
  usageCharacterCount7D: number;
  /** The play API usage character count of the voice in the last year. */
  playApiUsageCharacterCount1Y: number;
  /** The number of times the voice has been cloned. */
  clonedByCount: number;
  /** The rate multiplier of the voice. */
  rate?: number;
  /** The rate of the voice in USD per 1000 credits. null if default */
  fiatRate?: number;
  /** Whether free users are allowed to use the voice. */
  freeUsersAllowed: boolean;
  /** Whether live moderation is enabled for the voice. */
  liveModerationEnabled: boolean;
  /** Whether the voice is featured. */
  featured: boolean;
  /** The verified languages of the voice. */
  verifiedLanguages?: VerifiedVoiceLanguageResponseModel[];
  /** The notice period of the voice. */
  noticePeriod?: number;
  /** The Instagram username of the voice. */
  instagramUsername?: string;
  /** The Twitter username of the voice. */
  twitterUsername?: string;
  /** The YouTube username of the voice. */
  youtubeUsername?: string;
  /** The TikTok username of the voice. */
  tiktokUsername?: string;
  /** The image URL of the voice. */
  imageUrl?: string;
  /** Whether the voice was added by the user. */
  isAddedByUser?: boolean;
  /** Whether the voice is bookmarked by the current user. Only relevant when is_added_by_user is True. */
  isBookmarked?: boolean;
  /** Set when a workspace setting stops the requesting workspace from adding this voice. Null does not guarantee that adding it succeeds. custom_rates_disabled_by_workspace: the voice has a custom rate and the workspace has turned off voices with custom rates. */
  addBlockedReason?: LibraryVoiceResponseAddBlockedReason;
}
/**
 * zurg schema for the LibraryVoiceResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const libraryVoiceResponse: core.serialization.Schema<any, LibraryVoiceResponse> =
  core.serialization.object({
    publicOwnerId: core.serialization.property('public_owner_id', core.serialization.string()),
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    dateUnix: core.serialization.property('date_unix', core.serialization.number()),
    name: core.serialization.string(),
    accent: core.serialization.string(),
    gender: core.serialization.string(),
    age: core.serialization.string(),
    descriptive: core.serialization.string(),
    useCase: core.serialization.property('use_case', core.serialization.string()),
    category: core.serialization.lazy(() => libraryVoiceResponseCategory),
    language: core.serialization.string().optional(),
    locale: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    previewUrl: core.serialization.property('preview_url', core.serialization.string().optional()),
    usageCharacterCount1Y: core.serialization.property(
      'usage_character_count_1y',
      core.serialization.number(),
    ),
    usageCharacterCount7D: core.serialization.property(
      'usage_character_count_7d',
      core.serialization.number(),
    ),
    playApiUsageCharacterCount1Y: core.serialization.property(
      'play_api_usage_character_count_1y',
      core.serialization.number(),
    ),
    clonedByCount: core.serialization.property('cloned_by_count', core.serialization.number()),
    rate: core.serialization.number().optional(),
    fiatRate: core.serialization.property('fiat_rate', core.serialization.number().optional()),
    freeUsersAllowed: core.serialization.property(
      'free_users_allowed',
      core.serialization.boolean(),
    ),
    liveModerationEnabled: core.serialization.property(
      'live_moderation_enabled',
      core.serialization.boolean(),
    ),
    featured: core.serialization.boolean(),
    verifiedLanguages: core.serialization.property(
      'verified_languages',
      core.serialization
        .list(core.serialization.lazy(() => verifiedVoiceLanguageResponseModel))
        .optional(),
    ),
    noticePeriod: core.serialization.property(
      'notice_period',
      core.serialization.number().optional(),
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
    imageUrl: core.serialization.property('image_url', core.serialization.string().optional()),
    isAddedByUser: core.serialization.property(
      'is_added_by_user',
      core.serialization.boolean().optional(),
    ),
    isBookmarked: core.serialization.property(
      'is_bookmarked',
      core.serialization.boolean().optional(),
    ),
    addBlockedReason: core.serialization.property(
      'add_blocked_reason',
      core.serialization.lazy(() => libraryVoiceResponseAddBlockedReason).optional(),
    ),
  });
export const libraryVoiceResponseResponse = libraryVoiceResponse;
export const libraryVoiceResponseRequest = libraryVoiceResponse;

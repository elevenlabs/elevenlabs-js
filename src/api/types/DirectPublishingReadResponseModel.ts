import * as core from '../../core';
import {
  ReadMetadataChapterDbModel,
  readMetadataChapterDbModel,
} from './ReadMetadataChapterDbModel';
import {
  DirectPublishingReadResponseModelDisplayMode,
  directPublishingReadResponseModelDisplayMode,
} from './DirectPublishingReadResponseModelDisplayMode';
import {
  DirectPublishingReadResponseModelGenreItem,
  directPublishingReadResponseModelGenreItem,
} from './DirectPublishingReadResponseModelGenreItem';
import {
  DirectPublishingReadResponseModelTargetAudience,
  directPublishingReadResponseModelTargetAudience,
} from './DirectPublishingReadResponseModelTargetAudience';
import { ReadLegalTerms, readLegalTerms } from './ReadLegalTerms';
import { Contributor, contributor } from './Contributor';
import {
  DirectPublishingReadResponseModelPayoutType,
  directPublishingReadResponseModelPayoutType,
} from './DirectPublishingReadResponseModelPayoutType';
import {
  DirectPublishingReadResponseModelCurrency,
  directPublishingReadResponseModelCurrency,
} from './DirectPublishingReadResponseModelCurrency';
import { PreviewAudioDbModel, previewAudioDbModel } from './PreviewAudioDbModel';
import { SampleConfigDbModel, sampleConfigDbModel } from './SampleConfigDbModel';
import { ReviewResponseModel, reviewResponseModel } from './ReviewResponseModel';

export interface DirectPublishingReadResponseModel {
  readId: string;
  createdAtUnix: number;
  updatedAtUnix: number;
  wordCount: number;
  charCount: number;
  chapters: ReadMetadataChapterDbModel[];
  title?: string;
  author?: string;
  description?: string;
  articleImageUrl?: string;
  language?: string;
  locale?: string;
  displayMode?: DirectPublishingReadResponseModelDisplayMode;
  genre?: DirectPublishingReadResponseModelGenreItem[];
  fiction?: string;
  contentType?: string;
  originalFileType?: string;
  targetAudience?: DirectPublishingReadResponseModelTargetAudience;
  matureContent?: boolean;
  safesearchAdult?: boolean;
  origin?: string;
  publicationDate?: string;
  isbn?: string;
  ean?: string;
  legalTerms?: ReadLegalTerms;
  contentGuidelinesTerms?: ReadLegalTerms;
  lastUpdatedFromProjectUnix?: number;
  publishingProjectId?: string;
  publishingState?: string;
  publisherProfileId?: string;
  qualityScore?: number;
  publisher?: string;
  copyright?: string;
  subtitle?: string;
  distributionTerritories?: string[];
  edition?: string;
  contributors?: Contributor[];
  payoutType?: DirectPublishingReadResponseModelPayoutType;
  listPrice?: number;
  currency?: DirectPublishingReadResponseModelCurrency;
  originalAudioProjectExportId?: string;
  originalAudioDocumentId?: string;
  seriesId?: string;
  volume?: number;
  publishedAtUnix?: number;
  readSlug?: string;
  previewAudioObject?: PreviewAudioDbModel;
  sampleConfig?: SampleConfigDbModel;
  review?: ReviewResponseModel;
  voiceId?: string;
  canUseAssistant?: boolean;
  isVoiceChangerOn?: boolean;
  restrictedToUserEmailDomains?: string[];
}
/**
 * zurg schema for the DirectPublishingReadResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const directPublishingReadResponseModel: core.serialization.Schema<
  any,
  DirectPublishingReadResponseModel
> = core.serialization.object({
  readId: core.serialization.property('read_id', core.serialization.string()),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  updatedAtUnix: core.serialization.property('updated_at_unix', core.serialization.number()),
  wordCount: core.serialization.property('word_count', core.serialization.number()),
  charCount: core.serialization.property('char_count', core.serialization.number()),
  chapters: core.serialization.list(core.serialization.lazy(() => readMetadataChapterDbModel)),
  title: core.serialization.string().optional(),
  author: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  articleImageUrl: core.serialization.property(
    'article_image_url',
    core.serialization.string().optional(),
  ),
  language: core.serialization.string().optional(),
  locale: core.serialization.string().optional(),
  displayMode: core.serialization.property(
    'display_mode',
    core.serialization.lazy(() => directPublishingReadResponseModelDisplayMode).optional(),
  ),
  genre: core.serialization
    .list(core.serialization.lazy(() => directPublishingReadResponseModelGenreItem))
    .optional(),
  fiction: core.serialization.string().optional(),
  contentType: core.serialization.property('content_type', core.serialization.string().optional()),
  originalFileType: core.serialization.property(
    'original_file_type',
    core.serialization.string().optional(),
  ),
  targetAudience: core.serialization.property(
    'target_audience',
    core.serialization.lazy(() => directPublishingReadResponseModelTargetAudience).optional(),
  ),
  matureContent: core.serialization.property(
    'mature_content',
    core.serialization.boolean().optional(),
  ),
  safesearchAdult: core.serialization.property(
    'safesearch_adult',
    core.serialization.boolean().optional(),
  ),
  origin: core.serialization.string().optional(),
  publicationDate: core.serialization.property(
    'publication_date',
    core.serialization.string().optional(),
  ),
  isbn: core.serialization.string().optional(),
  ean: core.serialization.string().optional(),
  legalTerms: core.serialization.property(
    'legal_terms',
    core.serialization.lazy(() => readLegalTerms).optional(),
  ),
  contentGuidelinesTerms: core.serialization.property(
    'content_guidelines_terms',
    core.serialization.lazy(() => readLegalTerms).optional(),
  ),
  lastUpdatedFromProjectUnix: core.serialization.property(
    'last_updated_from_project_unix',
    core.serialization.number().optional(),
  ),
  publishingProjectId: core.serialization.property(
    'publishing_project_id',
    core.serialization.string().optional(),
  ),
  publishingState: core.serialization.property(
    'publishing_state',
    core.serialization.string().optional(),
  ),
  publisherProfileId: core.serialization.property(
    'publisher_profile_id',
    core.serialization.string().optional(),
  ),
  qualityScore: core.serialization.property(
    'quality_score',
    core.serialization.number().optional(),
  ),
  publisher: core.serialization.string().optional(),
  copyright: core.serialization.string().optional(),
  subtitle: core.serialization.string().optional(),
  distributionTerritories: core.serialization.property(
    'distribution_territories',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  edition: core.serialization.string().optional(),
  contributors: core.serialization.list(core.serialization.lazy(() => contributor)).optional(),
  payoutType: core.serialization.property(
    'payout_type',
    core.serialization.lazy(() => directPublishingReadResponseModelPayoutType).optional(),
  ),
  listPrice: core.serialization.property('list_price', core.serialization.number().optional()),
  currency: core.serialization.lazy(() => directPublishingReadResponseModelCurrency).optional(),
  originalAudioProjectExportId: core.serialization.property(
    'original_audio_project_export_id',
    core.serialization.string().optional(),
  ),
  originalAudioDocumentId: core.serialization.property(
    'original_audio_document_id',
    core.serialization.string().optional(),
  ),
  seriesId: core.serialization.property('series_id', core.serialization.string().optional()),
  volume: core.serialization.number().optional(),
  publishedAtUnix: core.serialization.property(
    'published_at_unix',
    core.serialization.number().optional(),
  ),
  readSlug: core.serialization.property('read_slug', core.serialization.string().optional()),
  previewAudioObject: core.serialization.property(
    'preview_audio_object',
    core.serialization.lazy(() => previewAudioDbModel).optional(),
  ),
  sampleConfig: core.serialization.property(
    'sample_config',
    core.serialization.lazy(() => sampleConfigDbModel).optional(),
  ),
  review: core.serialization.lazy(() => reviewResponseModel).optional(),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  canUseAssistant: core.serialization.property(
    'can_use_assistant',
    core.serialization.boolean().optional(),
  ),
  isVoiceChangerOn: core.serialization.property(
    'is_voice_changer_on',
    core.serialization.boolean().optional(),
  ),
  restrictedToUserEmailDomains: core.serialization.property(
    'restricted_to_user_email_domains',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const directPublishingReadResponseModelResponse = directPublishingReadResponseModel;
export const directPublishingReadResponseModelRequest = directPublishingReadResponseModel;

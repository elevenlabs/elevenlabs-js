import * as core from '../../core';
import {
  SpeechHistoryItemResponseVoiceCategory,
  speechHistoryItemResponseVoiceCategory,
} from './SpeechHistoryItemResponseVoiceCategory';
import {
  SpeechHistoryItemResponseSource,
  speechHistoryItemResponseSource,
} from './SpeechHistoryItemResponseSource';
import {
  HistoryAlignmentsResponseModel,
  historyAlignmentsResponseModel,
} from './HistoryAlignmentsResponseModel';
import {
  DialogueInputResponseModel,
  dialogueInputResponseModel,
} from './DialogueInputResponseModel';

export interface SpeechHistoryItemResponse {
  /** The ID of the history item. */
  historyItemId: string;
  /** The ID of the request. */
  requestId?: string;
  /** The ID of the voice used. */
  voiceId?: string;
  /** The ID of the model. */
  modelId?: string;
  /** The name of the voice. */
  voiceName?: string;
  /** The category of the voice. Either 'premade', 'cloned', 'generated' or 'professional'. */
  voiceCategory?: SpeechHistoryItemResponseVoiceCategory;
  /** The text used to generate the audio item. */
  text?: string;
  /** Unix timestamp of when the item was created. */
  dateUnix: number;
  /** The character count change from. */
  characterCountChangeFrom: number;
  /** The character count change to. */
  characterCountChangeTo: number;
  /** The content type of the generated item. */
  contentType: string;
  state?: unknown;
  /** The settings of the history item. */
  settings?: Record<string, unknown>;
  /** The ID of the share link. */
  shareLinkId?: string;
  /** The source of the history item. Either TTS (text to speech), STS (speech to text), AN (audio native), Projects, Dubbing, PlayAPI, PD (pronunciation dictionary) or ConvAI (Agents Platform). */
  source?: SpeechHistoryItemResponseSource;
  /** The alignments of the history item. */
  alignments?: HistoryAlignmentsResponseModel;
  /** The dialogue (voice and text pairs) used to generate the audio item. If this is set then the top level `text` and `voice_id` fields will be empty. */
  dialogue?: DialogueInputResponseModel[];
  /** The output format the audio was originally generated in. */
  outputFormat?: string;
}
/**
 * zurg schema for the SpeechHistoryItemResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechHistoryItemResponse: core.serialization.Schema<any, SpeechHistoryItemResponse> =
  core.serialization.object({
    historyItemId: core.serialization.property('history_item_id', core.serialization.string()),
    requestId: core.serialization.property('request_id', core.serialization.string().optional()),
    voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
    modelId: core.serialization.property('model_id', core.serialization.string().optional()),
    voiceName: core.serialization.property('voice_name', core.serialization.string().optional()),
    voiceCategory: core.serialization.property(
      'voice_category',
      core.serialization.lazy(() => speechHistoryItemResponseVoiceCategory).optional(),
    ),
    text: core.serialization.string().optional(),
    dateUnix: core.serialization.property('date_unix', core.serialization.number()),
    characterCountChangeFrom: core.serialization.property(
      'character_count_change_from',
      core.serialization.number(),
    ),
    characterCountChangeTo: core.serialization.property(
      'character_count_change_to',
      core.serialization.number(),
    ),
    contentType: core.serialization.property('content_type', core.serialization.string()),
    state: core.serialization.unknown().optional(),
    settings: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
    shareLinkId: core.serialization.property(
      'share_link_id',
      core.serialization.string().optional(),
    ),
    source: core.serialization.lazy(() => speechHistoryItemResponseSource).optional(),
    alignments: core.serialization.lazy(() => historyAlignmentsResponseModel).optional(),
    dialogue: core.serialization
      .list(core.serialization.lazy(() => dialogueInputResponseModel))
      .optional(),
    outputFormat: core.serialization.property(
      'output_format',
      core.serialization.string().optional(),
    ),
  });
export const speechHistoryItemResponseResponse = speechHistoryItemResponse;
export const speechHistoryItemResponseRequest = speechHistoryItemResponse;

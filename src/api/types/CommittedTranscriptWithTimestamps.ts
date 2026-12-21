import * as core from '../../core';
import {
  CommittedTranscriptWithTimestampsMessageType,
  committedTranscriptWithTimestampsMessageType,
} from './CommittedTranscriptWithTimestampsMessageType';
import {
  CommittedTranscriptWithTimestampsWordsItem,
  committedTranscriptWithTimestampsWordsItem,
} from './CommittedTranscriptWithTimestampsWordsItem';

export interface CommittedTranscriptWithTimestamps {
  messageType?: CommittedTranscriptWithTimestampsMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
  languageCode?: string;
  words?: CommittedTranscriptWithTimestampsWordsItem[];
}
/**
 * zurg schema for the CommittedTranscriptWithTimestamps model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const committedTranscriptWithTimestamps: core.serialization.Schema<
  any,
  CommittedTranscriptWithTimestamps
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => committedTranscriptWithTimestampsMessageType).optional(),
  ),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
  text: core.serialization.string(),
  languageCode: core.serialization.property(
    'language_code',
    core.serialization.string().optional(),
  ),
  words: core.serialization
    .list(core.serialization.lazy(() => committedTranscriptWithTimestampsWordsItem))
    .optional(),
});
export const committedTranscriptWithTimestampsResponse = committedTranscriptWithTimestamps;
export const committedTranscriptWithTimestampsRequest = committedTranscriptWithTimestamps;

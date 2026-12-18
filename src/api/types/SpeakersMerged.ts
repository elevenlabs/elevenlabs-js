import * as core from '../../core';
import { SpeakersMergedMessageType, speakersMergedMessageType } from './SpeakersMergedMessageType';

/**
 * With diarize, two speaker_ids turned out to be one person: every earlier use of
from_speaker_id, in partial or diarized transcripts, is to_speaker_id. Ids are never
reused; merges chain, so apply them in the order received.
 */
export interface SpeakersMerged {
  messageType?: SpeakersMergedMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  fromSpeakerId: string;
  toSpeakerId: string;
}
/**
 * zurg schema for the SpeakersMerged model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakersMerged: core.serialization.Schema<any, SpeakersMerged> =
  core.serialization.object({
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => speakersMergedMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    fromSpeakerId: core.serialization.property('from_speaker_id', core.serialization.string()),
    toSpeakerId: core.serialization.property('to_speaker_id', core.serialization.string()),
  });
export const speakersMergedResponse = speakersMerged;
export const speakersMergedRequest = speakersMerged;

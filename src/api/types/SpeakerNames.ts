import * as core from '../../core';
import { SpeakerNamesMessageType, speakerNamesMessageType } from './SpeakerNamesMessageType';

/**
 * With infer_speaker_names, the names inferred so far for diarized speakers, keyed
by speaker_id. Sent in full each time a speaker is named or a merge changes the
names.
 */
export interface SpeakerNames {
  messageType?: SpeakerNamesMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  speakerNames: Record<string, string>;
}
/**
 * zurg schema for the SpeakerNames model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerNames: core.serialization.Schema<any, SpeakerNames> = core.serialization.object(
  {
    messageType: core.serialization.property(
      'message_type',
      core.serialization.lazy(() => speakerNamesMessageType).optional(),
    ),
    channelIndex: core.serialization.property(
      'channel_index',
      core.serialization.number().optional(),
    ),
    speakerNames: core.serialization.property(
      'speaker_names',
      core.serialization.record(core.serialization.string(), core.serialization.string()),
    ),
  },
);
export const speakerNamesResponse = speakerNames;
export const speakerNamesRequest = speakerNames;

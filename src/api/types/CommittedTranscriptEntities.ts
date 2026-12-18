import * as core from '../../core';
import {
  CommittedTranscriptEntitiesMessageType,
  committedTranscriptEntitiesMessageType,
} from './CommittedTranscriptEntitiesMessageType';
import {
  CommittedTranscriptEntitiesEntitiesItem,
  committedTranscriptEntitiesEntitiesItem,
} from './CommittedTranscriptEntitiesEntitiesItem';

export interface CommittedTranscriptEntities {
  messageType?: CommittedTranscriptEntitiesMessageType;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
  text: string;
  entities?: CommittedTranscriptEntitiesEntitiesItem[];
}
/**
 * zurg schema for the CommittedTranscriptEntities model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const committedTranscriptEntities: core.serialization.Schema<
  any,
  CommittedTranscriptEntities
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => committedTranscriptEntitiesMessageType).optional(),
  ),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
  text: core.serialization.string(),
  entities: core.serialization
    .list(core.serialization.lazy(() => committedTranscriptEntitiesEntitiesItem))
    .optional(),
});
export const committedTranscriptEntitiesResponse = committedTranscriptEntities;
export const committedTranscriptEntitiesRequest = committedTranscriptEntities;

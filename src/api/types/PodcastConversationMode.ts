import * as core from '../../core';
import {
  PodcastConversationModeData,
  podcastConversationModeData,
} from './PodcastConversationModeData';

export interface PodcastConversationMode {
  conversation: PodcastConversationModeData;
}
/**
 * zurg schema for the PodcastConversationMode model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastConversationMode: core.serialization.Schema<any, PodcastConversationMode> =
  core.serialization.object({
    conversation: core.serialization.lazy(() => podcastConversationModeData),
  });
export const podcastConversationModeResponse = podcastConversationMode;
export const podcastConversationModeRequest = podcastConversationMode;

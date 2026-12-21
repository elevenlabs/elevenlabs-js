import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastConversationModeRequest,
  podcastConversationModeResponse,
} from '../../api/types/PodcastConversationMode';
import type { PodcastConversationModeData } from './PodcastConversationModeData';

export const PodcastConversationMode: core.serialization.Schema<
  PodcastConversationMode.Raw,
  ElevenLabs.PodcastConversationMode
> = podcastConversationModeResponse;

export declare namespace PodcastConversationMode {
  export interface Raw {
    conversation: PodcastConversationModeData.Raw;
  }
}

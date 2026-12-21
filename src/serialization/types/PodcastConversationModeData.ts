import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastConversationModeDataRequest,
  podcastConversationModeDataResponse,
} from '../../api/types/PodcastConversationModeData';

export const PodcastConversationModeData: core.serialization.Schema<
  PodcastConversationModeData.Raw,
  ElevenLabs.PodcastConversationModeData
> = podcastConversationModeDataResponse;

export declare namespace PodcastConversationModeData {
  export interface Raw {
    host_voice_id: string;
    guest_voice_id: string;
  }
}

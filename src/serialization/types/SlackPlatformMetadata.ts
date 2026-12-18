import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  slackPlatformMetadataRequest,
  slackPlatformMetadataResponse,
} from '../../api/types/SlackPlatformMetadata';

export const SlackPlatformMetadata: core.serialization.Schema<
  SlackPlatformMetadata.Raw,
  ElevenLabs.SlackPlatformMetadata
> = slackPlatformMetadataResponse;

export declare namespace SlackPlatformMetadata {
  export interface Raw {
    channel_id: string;
    thread_ts: string;
    slack_user_id: string;
    team_id: string;
    trigger_message_ts: string;
    channel_type: string | null;
  }
}

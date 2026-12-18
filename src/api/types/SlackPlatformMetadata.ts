import * as core from '../../core';

export interface SlackPlatformMetadata {
  channelId: string;
  threadTs: string;
  slackUserId: string;
  teamId: string;
  triggerMessageTs: string;
  channelType?: string;
}
/**
 * zurg schema for the SlackPlatformMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const slackPlatformMetadata: core.serialization.Schema<any, SlackPlatformMetadata> =
  core.serialization.object({
    channelId: core.serialization.property('channel_id', core.serialization.string()),
    threadTs: core.serialization.property('thread_ts', core.serialization.string()),
    slackUserId: core.serialization.property('slack_user_id', core.serialization.string()),
    teamId: core.serialization.property('team_id', core.serialization.string()),
    triggerMessageTs: core.serialization.property(
      'trigger_message_ts',
      core.serialization.string(),
    ),
    channelType: core.serialization.property(
      'channel_type',
      core.serialization.string().optional(),
    ),
  });
export const slackPlatformMetadataResponse = slackPlatformMetadata;
export const slackPlatformMetadataRequest = slackPlatformMetadata;

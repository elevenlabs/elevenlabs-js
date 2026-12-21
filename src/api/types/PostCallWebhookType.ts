import * as core from '../../core';

export const PostCallWebhookType = {
  Transcript: 'transcript',
  UnredactedTranscript: 'unredacted_transcript',
  Audio: 'audio',
  UnredactedAudio: 'unredacted_audio',
} as const;

export type PostCallWebhookType = (typeof PostCallWebhookType)[keyof typeof PostCallWebhookType];

export const postCallWebhookType: core.serialization.Schema<any, PostCallWebhookType> =
  core.serialization.enum_(['transcript', 'unredacted_transcript', 'audio', 'unredacted_audio']);

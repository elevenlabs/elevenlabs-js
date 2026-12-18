import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { postCallWebhookType } from '../../api/types/PostCallWebhookType';

export const PostCallWebhookType: core.serialization.Schema<
  PostCallWebhookType.Raw,
  ElevenLabs.PostCallWebhookType
> = postCallWebhookType;

export declare namespace PostCallWebhookType {
  export type Raw = 'transcript' | 'unredacted_transcript' | 'audio' | 'unredacted_audio';
}

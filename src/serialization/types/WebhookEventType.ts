import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { webhookEventType } from '../../api/types/WebhookEventType';

export const WebhookEventType: core.serialization.Schema<
  WebhookEventType.Raw,
  ElevenLabs.WebhookEventType
> = webhookEventType;

export declare namespace WebhookEventType {
  export type Raw =
    | 'transcript'
    | 'audio'
    | 'call_initiation_failure'
    | 'answering_machine_detection'
    | 'unredacted_transcript'
    | 'unredacted_audio';
}

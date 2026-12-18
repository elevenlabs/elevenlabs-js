import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workspaceWebhookEventType } from '../../api/types/WorkspaceWebhookEventType';

export const WorkspaceWebhookEventType: core.serialization.Schema<
  WorkspaceWebhookEventType.Raw,
  ElevenLabs.WorkspaceWebhookEventType
> = workspaceWebhookEventType;

export declare namespace WorkspaceWebhookEventType {
  export type Raw =
    | 'voice_library_removal_notice'
    | 'speech_to_text'
    | 'agent_qa'
    | 'flows'
    | 'support_ticket';
}

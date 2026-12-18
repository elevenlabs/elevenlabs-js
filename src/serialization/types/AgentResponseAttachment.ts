import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentResponseAttachmentRequest,
  agentResponseAttachmentResponse,
} from '../../api/types/AgentResponseAttachment';

export const AgentResponseAttachment: core.serialization.Schema<
  AgentResponseAttachment.Raw,
  ElevenLabs.AgentResponseAttachment
> = agentResponseAttachmentResponse;

export declare namespace AgentResponseAttachment {
  export interface Raw {
    url: string;
    name: string;
    mime_type?: string | null;
  }
}

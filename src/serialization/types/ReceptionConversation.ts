import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationRequest,
  receptionConversationResponse,
} from '../../api/types/ReceptionConversation';
import type { ReceptionConversationAnalysis } from './ReceptionConversationAnalysis';
import type { ReceptionConversationDirection } from './ReceptionConversationDirection';
import type { ReceptionConversationStatus } from './ReceptionConversationStatus';
import type { ReceptionConversationUsage } from './ReceptionConversationUsage';
import type { UsageChannel } from './UsageChannel';

export const ReceptionConversation: core.serialization.Schema<
  ReceptionConversation.Raw,
  ElevenLabs.ReceptionConversation
> = receptionConversationResponse;

export declare namespace ReceptionConversation {
  export interface Raw {
    conversation_id: string;
    workspace_id: string;
    agent_id: string;
    channel: UsageChannel.Raw;
    direction: ReceptionConversationDirection.Raw | null;
    call_sid: string | null;
    status: ReceptionConversationStatus.Raw;
    start_time_unix_secs: number;
    call_duration_secs: number;
    usage: ReceptionConversationUsage.Raw;
    analysis: ReceptionConversationAnalysis.Raw;
  }
}

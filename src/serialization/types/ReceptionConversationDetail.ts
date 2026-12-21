import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationDetailRequest,
  receptionConversationDetailResponse,
} from '../../api/types/ReceptionConversationDetail';
import type { ReceptionConversationAnalysis } from './ReceptionConversationAnalysis';
import type { ReceptionConversationCallerMessage } from './ReceptionConversationCallerMessage';
import type { ReceptionConversationDetailDirection } from './ReceptionConversationDetailDirection';
import type { ReceptionConversationDetailStatus } from './ReceptionConversationDetailStatus';
import type { ReceptionConversationKnowledgeGap } from './ReceptionConversationKnowledgeGap';
import type { ReceptionConversationUsage } from './ReceptionConversationUsage';
import type { ReceptionTranscriptTurn } from './ReceptionTranscriptTurn';
import type { UsageChannel } from './UsageChannel';

export const ReceptionConversationDetail: core.serialization.Schema<
  ReceptionConversationDetail.Raw,
  ElevenLabs.ReceptionConversationDetail
> = receptionConversationDetailResponse;

export declare namespace ReceptionConversationDetail {
  export interface Raw {
    conversation_id: string;
    workspace_id: string;
    agent_id: string;
    channel: UsageChannel.Raw;
    direction: ReceptionConversationDetailDirection.Raw | null;
    call_sid: string | null;
    status: ReceptionConversationDetailStatus.Raw;
    start_time_unix_secs: number;
    call_duration_secs: number;
    usage: ReceptionConversationUsage.Raw;
    analysis: ReceptionConversationAnalysis.Raw;
    recording_available: boolean;
    transcript: ReceptionTranscriptTurn.Raw[];
    messages: ReceptionConversationCallerMessage.Raw[];
    knowledge_gaps: ReceptionConversationKnowledgeGap.Raw[];
  }
}

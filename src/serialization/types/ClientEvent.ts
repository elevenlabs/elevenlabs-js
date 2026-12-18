import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { clientEvent } from '../../api/types/ClientEvent';

export const ClientEvent: core.serialization.Schema<ClientEvent.Raw, ElevenLabs.ClientEvent> =
  clientEvent;

export declare namespace ClientEvent {
  export type Raw =
    | 'conversation_initiation_metadata'
    | 'asr_initiation_metadata'
    | 'ping'
    | 'audio'
    | 'interruption'
    | 'user_transcript'
    | 'tentative_user_transcript'
    | 'agent_response'
    | 'agent_response_correction'
    | 'client_tool_call'
    | 'mcp_tool_call'
    | 'mcp_connection_status'
    | 'agent_tool_request'
    | 'agent_tool_response'
    | 'agent_tool_response_full_payload'
    | 'agent_response_metadata'
    | 'vad_score'
    | 'agent_chat_response_part'
    | 'client_error'
    | 'guardrail_triggered'
    | 'dtmf_request'
    | 'agent_response_complete'
    | 'context_usage'
    | 'agent_speaker'
    | 'internal_turn_probability'
    | 'internal_tentative_agent_response';
}

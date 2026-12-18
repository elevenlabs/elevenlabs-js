import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { responseConversationErrorType } from '../../api/types/ResponseConversationErrorType';

export const ResponseConversationErrorType: core.serialization.Schema<
  ResponseConversationErrorType.Raw,
  ElevenLabs.ResponseConversationErrorType
> = responseConversationErrorType;

export declare namespace ResponseConversationErrorType {
  export type Raw =
    | 'system_error'
    | 'call_initialization_error'
    | 'line_busy'
    | 'no_answer'
    | 'call_rejected'
    | 'blocked_by_user'
    | 'agent_configuration_error'
    | 'invalid_client_request'
    | 'permission_error'
    | 'entitlement_exceeded'
    | 'client_disconnected'
    | 'llm_error'
    | 'speech_error'
    | 'tool_error'
    | 'integration_error'
    | 'guardrail_triggered'
    | 'safety_violation'
    | 'max_duration_exceeded'
    | 'post_processing_error';
}

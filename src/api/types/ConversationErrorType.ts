import * as core from '../../core';

export const ConversationErrorType = {
  Unknown: 'unknown',
  CallInitializationError: 'call_initialization_error',
  LineBusy: 'line_busy',
  NoAnswer: 'no_answer',
  CallRejected: 'call_rejected',
  BlockedByUser: 'blocked_by_user',
  AgentConfigurationError: 'agent_configuration_error',
  InvalidClientRequest: 'invalid_client_request',
  PermissionError: 'permission_error',
  EntitlementExceeded: 'entitlement_exceeded',
  ClientDisconnected: 'client_disconnected',
  LlmError: 'llm_error',
  SpeechError: 'speech_error',
  ToolError: 'tool_error',
  IntegrationError: 'integration_error',
  DependencyError: 'dependency_error',
  GuardrailTriggered: 'guardrail_triggered',
  SafetyViolation: 'safety_violation',
  MaxDurationExceeded: 'max_duration_exceeded',
  WorkflowEndFailure: 'workflow_end_failure',
  InternalError: 'internal_error',
  PostProcessingError: 'post_processing_error',
} as const;

export type ConversationErrorType =
  (typeof ConversationErrorType)[keyof typeof ConversationErrorType];

export const conversationErrorType: core.serialization.Schema<any, ConversationErrorType> =
  core.serialization.enum_([
    'unknown',
    'call_initialization_error',
    'line_busy',
    'no_answer',
    'call_rejected',
    'blocked_by_user',
    'agent_configuration_error',
    'invalid_client_request',
    'permission_error',
    'entitlement_exceeded',
    'client_disconnected',
    'llm_error',
    'speech_error',
    'tool_error',
    'integration_error',
    'dependency_error',
    'guardrail_triggered',
    'safety_violation',
    'max_duration_exceeded',
    'workflow_end_failure',
    'internal_error',
    'post_processing_error',
  ]);

import * as core from '../../core';

export const ResponseConversationErrorType = {
  SystemError: 'system_error',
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
  GuardrailTriggered: 'guardrail_triggered',
  SafetyViolation: 'safety_violation',
  MaxDurationExceeded: 'max_duration_exceeded',
  PostProcessingError: 'post_processing_error',
} as const;

export type ResponseConversationErrorType =
  (typeof ResponseConversationErrorType)[keyof typeof ResponseConversationErrorType];

export const responseConversationErrorType: core.serialization.Schema<
  any,
  ResponseConversationErrorType
> = core.serialization.enum_([
  'system_error',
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
  'guardrail_triggered',
  'safety_violation',
  'max_duration_exceeded',
  'post_processing_error',
]);

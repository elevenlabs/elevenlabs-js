import {
  GetConversationsRequestFormat,
  getConversationsRequestFormat,
} from '../../types/GetConversationsRequestFormat';

export interface GetConversationsRequest {
  /** Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook. */
  format?: GetConversationsRequestFormat;
}

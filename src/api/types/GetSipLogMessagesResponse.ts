import * as core from '../../core';
import { SipLogMessage, sipLogMessage } from './SipLogMessage';

export interface GetSipLogMessagesResponse {
  sipMessages: SipLogMessage[];
  nextCursor?: string;
  hasMore?: boolean;
}
/**
 * zurg schema for the GetSipLogMessagesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getSipLogMessagesResponse: core.serialization.Schema<any, GetSipLogMessagesResponse> =
  core.serialization.object({
    sipMessages: core.serialization.property(
      'sip_messages',
      core.serialization.list(core.serialization.lazy(() => sipLogMessage)),
    ),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  });
export const getSipLogMessagesResponseResponse = getSipLogMessagesResponse;
export const getSipLogMessagesResponseRequest = getSipLogMessagesResponse;

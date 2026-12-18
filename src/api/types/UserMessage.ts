import * as core from '../../core';
import { UserMessageType, userMessageType } from './UserMessageType';
import { UserMessageSourceMedium, userMessageSourceMedium } from './UserMessageSourceMedium';

export interface UserMessage {
  id?: string;
  type?: UserMessageType;
  text?: string;
  userIdentifier?: string;
  sourceMedium?: UserMessageSourceMedium;
}
/**
 * zurg schema for the UserMessage model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userMessage: core.serialization.Schema<any, UserMessage> = core.serialization.object({
  id: core.serialization.string().optional(),
  type: core.serialization.lazy(() => userMessageType).optional(),
  text: core.serialization.string().optional(),
  userIdentifier: core.serialization.property(
    'user_identifier',
    core.serialization.string().optional(),
  ),
  sourceMedium: core.serialization.property(
    'source_medium',
    core.serialization.lazy(() => userMessageSourceMedium).optional(),
  ),
});
export const userMessageResponse = userMessage;
export const userMessageRequest = userMessage;

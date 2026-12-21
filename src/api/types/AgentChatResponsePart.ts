import * as core from '../../core';
import {
  AgentChatResponsePartTextResponsePart,
  agentChatResponsePartTextResponsePart,
} from './AgentChatResponsePartTextResponsePart';
import { Type2, type2 } from './Type2';

export interface AgentChatResponsePart {
  textResponsePart: AgentChatResponsePartTextResponsePart;
  type?: Type2;
}
/**
 * zurg schema for the AgentChatResponsePart model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentChatResponsePart: core.serialization.Schema<any, AgentChatResponsePart> =
  core.serialization.object({
    textResponsePart: core.serialization.property(
      'text_response_part',
      core.serialization.lazy(() => agentChatResponsePartTextResponsePart),
    ),
    type: core.serialization.lazy(() => type2).optional(),
  });
export const agentChatResponsePartResponse = agentChatResponsePart;
export const agentChatResponsePartRequest = agentChatResponsePart;

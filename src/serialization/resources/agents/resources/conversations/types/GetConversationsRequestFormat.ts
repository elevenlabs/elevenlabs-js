import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { getConversationsRequestFormat } from '../../../../../../api/resources/agents/resources/conversations/types/GetConversationsRequestFormat';

export const GetConversationsRequestFormat: core.serialization.Schema<
  GetConversationsRequestFormat.Raw,
  ElevenLabs.agents.conversations.GetConversationsRequestFormat
> = getConversationsRequestFormat;

export declare namespace GetConversationsRequestFormat {
  export type Raw = 'json' | 'opentelemetry';
}

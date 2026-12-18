import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sendConversationMessageStreamRequestInputItem } from '../../api/resources/agents/resources/conversations/types/SendConversationMessageStreamRequestInputItem';
import type { SendConversationMessageStreamRequestInputItem } from '../resources/agents/resources/conversations/types/SendConversationMessageStreamRequestInputItem';

export const SendConversationMessageStreamRequestInput: core.serialization.Schema<
  SendConversationMessageStreamRequestInput.Raw,
  ElevenLabs.SendConversationMessageStreamRequestInput
> = core.serialization.list(
  core.serialization.lazy(() => sendConversationMessageStreamRequestInputItem),
);

export declare namespace SendConversationMessageStreamRequestInput {
  export type Raw = SendConversationMessageStreamRequestInputItem.Raw[];
}

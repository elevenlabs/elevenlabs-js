import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sendConversationMessageRequestInputItem } from '../../api/resources/agents/resources/conversations/types/SendConversationMessageRequestInputItem';
import type { SendConversationMessageRequestInputItem } from '../resources/agents/resources/conversations/types/SendConversationMessageRequestInputItem';

export const SendConversationMessageRequestInput: core.serialization.Schema<
  SendConversationMessageRequestInput.Raw,
  ElevenLabs.SendConversationMessageRequestInput
> = core.serialization.list(core.serialization.lazy(() => sendConversationMessageRequestInputItem));

export declare namespace SendConversationMessageRequestInput {
  export type Raw = SendConversationMessageRequestInputItem.Raw[];
}

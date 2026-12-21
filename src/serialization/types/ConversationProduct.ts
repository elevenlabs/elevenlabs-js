import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationProduct } from '../../api/types/ConversationProduct';

export const ConversationProduct: core.serialization.Schema<
  ConversationProduct.Raw,
  ElevenLabs.ConversationProduct
> = conversationProduct;

export declare namespace ConversationProduct {
  export type Raw = 'agents' | 'speech_engine';
}

import * as core from '../../core';

export const GetConversationDetailsParamsSmbToolType = {
  GetConversationDetails: 'get_conversation_details',
} as const;

export type GetConversationDetailsParamsSmbToolType =
  (typeof GetConversationDetailsParamsSmbToolType)[keyof typeof GetConversationDetailsParamsSmbToolType];

export const getConversationDetailsParamsSmbToolType: core.serialization.Schema<
  any,
  GetConversationDetailsParamsSmbToolType
> = core.serialization.stringLiteral('get_conversation_details');

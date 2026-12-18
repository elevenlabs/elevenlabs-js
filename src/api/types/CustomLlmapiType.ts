import * as core from '../../core';

export const CustomLlmapiType = {
  ChatCompletions: 'chat_completions',
  Responses: 'responses',
  Websocket: 'websocket',
} as const;

export type CustomLlmapiType = (typeof CustomLlmapiType)[keyof typeof CustomLlmapiType];

export const customLlmapiType: core.serialization.Schema<any, CustomLlmapiType> =
  core.serialization.enum_(['chat_completions', 'responses', 'websocket']);

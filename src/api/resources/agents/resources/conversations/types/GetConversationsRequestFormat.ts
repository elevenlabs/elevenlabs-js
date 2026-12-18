import * as core from '../../../../../../core';

export const GetConversationsRequestFormat = {
  Json: 'json',
  Opentelemetry: 'opentelemetry',
} as const;

export type GetConversationsRequestFormat =
  (typeof GetConversationsRequestFormat)[keyof typeof GetConversationsRequestFormat];

export const getConversationsRequestFormat: core.serialization.Schema<
  any,
  GetConversationsRequestFormat
> = core.serialization.enum_(['json', 'opentelemetry']);

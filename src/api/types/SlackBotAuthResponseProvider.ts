import * as core from '../../core';

export const SlackBotAuthResponseProvider = {
  Slack: 'Slack',
} as const;

export type SlackBotAuthResponseProvider =
  (typeof SlackBotAuthResponseProvider)[keyof typeof SlackBotAuthResponseProvider];

export const slackBotAuthResponseProvider: core.serialization.Schema<
  any,
  SlackBotAuthResponseProvider
> = core.serialization.stringLiteral('Slack');

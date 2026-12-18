import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { slackBotAuthResponseProvider } from '../../api/types/SlackBotAuthResponseProvider';

export const SlackBotAuthResponseProvider: core.serialization.Schema<
  SlackBotAuthResponseProvider.Raw,
  ElevenLabs.SlackBotAuthResponseProvider
> = slackBotAuthResponseProvider;

export declare namespace SlackBotAuthResponseProvider {
  export type Raw = 'Slack';
}

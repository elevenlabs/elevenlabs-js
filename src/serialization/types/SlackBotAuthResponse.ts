import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  slackBotAuthResponseRequest,
  slackBotAuthResponseResponse,
} from '../../api/types/SlackBotAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';
import type { SlackBotAuthResponseProvider } from './SlackBotAuthResponseProvider';

export const SlackBotAuthResponse: core.serialization.Schema<
  SlackBotAuthResponse.Raw,
  ElevenLabs.SlackBotAuthResponse
> = slackBotAuthResponseResponse;

export declare namespace SlackBotAuthResponse {
  export interface Raw {
    name: string;
    provider?: SlackBotAuthResponseProvider.Raw | null;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}

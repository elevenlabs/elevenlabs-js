import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userMessageSourceMedium } from '../../api/types/UserMessageSourceMedium';

export const UserMessageSourceMedium: core.serialization.Schema<
  UserMessageSourceMedium.Raw,
  ElevenLabs.UserMessageSourceMedium
> = userMessageSourceMedium;

export declare namespace UserMessageSourceMedium {
  export type Raw = 'audio' | 'dtmf' | 'text' | 'image' | 'file';
}

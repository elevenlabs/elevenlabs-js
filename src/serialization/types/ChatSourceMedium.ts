import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chatSourceMedium } from '../../api/types/ChatSourceMedium';

export const ChatSourceMedium: core.serialization.Schema<
  ChatSourceMedium.Raw,
  ElevenLabs.ChatSourceMedium
> = chatSourceMedium;

export declare namespace ChatSourceMedium {
  export type Raw = 'audio' | 'dtmf' | 'text' | 'image' | 'file';
}

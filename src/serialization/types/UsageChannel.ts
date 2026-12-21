import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { usageChannel } from '../../api/types/UsageChannel';

export const UsageChannel: core.serialization.Schema<UsageChannel.Raw, ElevenLabs.UsageChannel> =
  usageChannel;

export declare namespace UsageChannel {
  export type Raw = 'phone' | 'web_voice' | 'human_first' | 'chat_message';
}

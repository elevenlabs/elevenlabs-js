import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { outboundChannel } from '../../api/types/OutboundChannel';

export const OutboundChannel: core.serialization.Schema<
  OutboundChannel.Raw,
  ElevenLabs.OutboundChannel
> = outboundChannel;

export declare namespace OutboundChannel {
  export type Raw = 'phone' | 'whatsapp';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { outboundMode } from '../../api/types/OutboundMode';

export const OutboundMode: core.serialization.Schema<OutboundMode.Raw, ElevenLabs.OutboundMode> =
  outboundMode;

export declare namespace OutboundMode {
  export type Raw = 'voice' | 'message';
}

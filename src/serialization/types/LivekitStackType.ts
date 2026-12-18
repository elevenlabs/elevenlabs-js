import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { livekitStackType } from '../../api/types/LivekitStackType';

export const LivekitStackType: core.serialization.Schema<
  LivekitStackType.Raw,
  ElevenLabs.LivekitStackType
> = livekitStackType;

export declare namespace LivekitStackType {
  export type Raw = 'standard' | 'static';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { firstMessageMode } from '../../api/types/FirstMessageMode';

export const FirstMessageMode: core.serialization.Schema<
  FirstMessageMode.Raw,
  ElevenLabs.FirstMessageMode
> = firstMessageMode;

export declare namespace FirstMessageMode {
  export type Raw = 'interruptible' | 'uninterruptible' | 'recording_notice';
}

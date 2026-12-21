import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { iconTheme } from '../../api/types/IconTheme';

export const IconTheme: core.serialization.Schema<IconTheme.Raw, ElevenLabs.IconTheme> = iconTheme;

export declare namespace IconTheme {
  export type Raw = 'light' | 'dark';
}

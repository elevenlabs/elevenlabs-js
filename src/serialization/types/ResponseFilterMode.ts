import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { responseFilterMode } from '../../api/types/ResponseFilterMode';

export const ResponseFilterMode: core.serialization.Schema<
  ResponseFilterMode.Raw,
  ElevenLabs.ResponseFilterMode
> = responseFilterMode;

export declare namespace ResponseFilterMode {
  export type Raw = 'all' | 'allow' | 'hide_all';
}

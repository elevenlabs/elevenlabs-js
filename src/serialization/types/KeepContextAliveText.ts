import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { keepContextAliveText } from '../../api/types/KeepContextAliveText';

export const KeepContextAliveText: core.serialization.Schema<
  KeepContextAliveText.Raw,
  ElevenLabs.KeepContextAliveText
> = keepContextAliveText;

export declare namespace KeepContextAliveText {
  export type Raw = '';
}

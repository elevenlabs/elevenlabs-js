import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initializeConnectionMultiText } from '../../api/types/InitializeConnectionMultiText';

export const InitializeConnectionMultiText: core.serialization.Schema<
  InitializeConnectionMultiText.Raw,
  ElevenLabs.InitializeConnectionMultiText
> = initializeConnectionMultiText;

export declare namespace InitializeConnectionMultiText {
  export type Raw = ' ';
}

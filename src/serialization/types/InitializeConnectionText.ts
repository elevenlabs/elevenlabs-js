import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initializeConnectionText } from '../../api/types/InitializeConnectionText';

export const InitializeConnectionText: core.serialization.Schema<
  InitializeConnectionText.Raw,
  ElevenLabs.InitializeConnectionText
> = initializeConnectionText;

export declare namespace InitializeConnectionText {
  export type Raw = ' ';
}

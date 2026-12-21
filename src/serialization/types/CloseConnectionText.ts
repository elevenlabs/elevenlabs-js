import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closeConnectionText } from '../../api/types/CloseConnectionText';

export const CloseConnectionText: core.serialization.Schema<
  CloseConnectionText.Raw,
  ElevenLabs.CloseConnectionText
> = closeConnectionText;

export declare namespace CloseConnectionText {
  export type Raw = '';
}

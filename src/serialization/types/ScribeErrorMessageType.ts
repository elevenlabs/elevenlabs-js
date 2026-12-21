import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeErrorMessageType } from '../../api/types/ScribeErrorMessageType';

export const ScribeErrorMessageType: core.serialization.Schema<
  ScribeErrorMessageType.Raw,
  ElevenLabs.ScribeErrorMessageType
> = scribeErrorMessageType;

export declare namespace ScribeErrorMessageType {
  export type Raw = 'error';
}

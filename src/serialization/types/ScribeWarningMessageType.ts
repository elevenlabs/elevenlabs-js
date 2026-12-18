import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeWarningMessageType } from '../../api/types/ScribeWarningMessageType';

export const ScribeWarningMessageType: core.serialization.Schema<
  ScribeWarningMessageType.Raw,
  ElevenLabs.ScribeWarningMessageType
> = scribeWarningMessageType;

export declare namespace ScribeWarningMessageType {
  export type Raw = 'warning';
}

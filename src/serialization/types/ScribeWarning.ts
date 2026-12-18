import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeWarningRequest, scribeWarningResponse } from '../../api/types/ScribeWarning';
import type { ScribeWarningMessageType } from './ScribeWarningMessageType';

export const ScribeWarning: core.serialization.Schema<ScribeWarning.Raw, ElevenLabs.ScribeWarning> =
  scribeWarningResponse;

export declare namespace ScribeWarning {
  export interface Raw {
    message_type?: ScribeWarningMessageType.Raw | null;
    channel_index?: number | null;
    warning: string;
  }
}

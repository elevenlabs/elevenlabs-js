import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { closeRequest, closeResponse } from '../../api/types/Close';
import type { CloseType } from './CloseType';

export const Close: core.serialization.Schema<Close.Raw, ElevenLabs.Close> =
  closeResponse as unknown as core.serialization.Schema<Close.Raw, ElevenLabs.Close>;

export declare namespace Close {
  export interface Raw {
    type: CloseType.Raw;
  }
}

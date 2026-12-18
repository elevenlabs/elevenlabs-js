import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initType } from '../../api/types/InitType';

export const InitType: core.serialization.Schema<InitType.Raw, ElevenLabs.InitType> = initType;

export declare namespace InitType {
  export type Raw = 'init';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const Age: core.serialization.Schema<Age.Raw, ElevenLabs.Age> = core.serialization.unknown();

export declare namespace Age {
  export type Raw = unknown;
}

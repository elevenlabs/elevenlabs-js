import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const Gender: core.serialization.Schema<Gender.Raw, ElevenLabs.Gender> =
  core.serialization.unknown();

export declare namespace Gender {
  export type Raw = unknown;
}

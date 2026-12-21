import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const MediaId: core.serialization.Schema<MediaId.Raw, ElevenLabs.MediaId> =
  core.serialization.string();

export declare namespace MediaId {
  export type Raw = string;
}

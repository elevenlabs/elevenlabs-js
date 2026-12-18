import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const SupportedLang: core.serialization.Schema<SupportedLang.Raw, ElevenLabs.SupportedLang> =
  core.serialization.string();

export declare namespace SupportedLang {
  export type Raw = string;
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { verbosity } from '../../api/types/Verbosity';

export const Verbosity: core.serialization.Schema<Verbosity.Raw, ElevenLabs.Verbosity> = verbosity;

export declare namespace Verbosity {
  export type Raw = 'auto' | 'concise' | 'thorough';
}

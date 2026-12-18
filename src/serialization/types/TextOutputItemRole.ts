import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textOutputItemRole } from '../../api/types/TextOutputItemRole';

export const TextOutputItemRole: core.serialization.Schema<
  TextOutputItemRole.Raw,
  ElevenLabs.TextOutputItemRole
> = textOutputItemRole;

export declare namespace TextOutputItemRole {
  export type Raw = 'agent';
}

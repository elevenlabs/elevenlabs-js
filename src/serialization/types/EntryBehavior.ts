import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { entryBehavior } from '../../api/types/EntryBehavior';

export const EntryBehavior: core.serialization.Schema<EntryBehavior.Raw, ElevenLabs.EntryBehavior> =
  entryBehavior;

export declare namespace EntryBehavior {
  export type Raw = 'generate_immediately' | 'wait_for_user' | 'auto';
}

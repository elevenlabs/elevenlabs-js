import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionServiceKind } from '../../api/types/ReceptionServiceKind';

export const ReceptionServiceKind: core.serialization.Schema<
  ReceptionServiceKind.Raw,
  ElevenLabs.ReceptionServiceKind
> = receptionServiceKind;

export declare namespace ReceptionServiceKind {
  export type Raw = 'classic' | 'rental' | 'group';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { hidingReason } from '../../api/types/HidingReason';

export const HidingReason: core.serialization.Schema<HidingReason.Raw, ElevenLabs.HidingReason> =
  hidingReason;

export declare namespace HidingReason {
  export type Raw = 'smb_assistant';
}

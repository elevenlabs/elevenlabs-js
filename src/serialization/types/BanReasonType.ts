import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { banReasonType } from '../../api/types/BanReasonType';

export const BanReasonType: core.serialization.Schema<BanReasonType.Raw, ElevenLabs.BanReasonType> =
  banReasonType;

export declare namespace BanReasonType {
  export type Raw = 'safety' | 'manual';
}

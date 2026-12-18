import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { seatType } from '../../api/types/SeatType';

export const SeatType: core.serialization.Schema<SeatType.Raw, ElevenLabs.SeatType> = seatType;

export declare namespace SeatType {
  export type Raw = 'workspace_admin' | 'workspace_member' | 'workspace_lite_member';
}

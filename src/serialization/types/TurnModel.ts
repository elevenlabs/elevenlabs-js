import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { turnModel } from '../../api/types/TurnModel';

export const TurnModel: core.serialization.Schema<TurnModel.Raw, ElevenLabs.TurnModel> = turnModel;

export declare namespace TurnModel {
  export type Raw = 'turn_v2' | 'turn_v3';
}

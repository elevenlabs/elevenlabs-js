import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { binaryScoringRequest, binaryScoringResponse } from '../../api/types/BinaryScoring';

export const BinaryScoring: core.serialization.Schema<BinaryScoring.Raw, ElevenLabs.BinaryScoring> =
  binaryScoringResponse;

export declare namespace BinaryScoring {
  export interface Raw {}
}

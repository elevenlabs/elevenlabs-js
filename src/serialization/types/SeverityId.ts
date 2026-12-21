import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { severityId } from '../../api/types/SeverityId';

export const SeverityId: core.serialization.Schema<SeverityId.Raw, ElevenLabs.SeverityId> =
  severityId;

export declare namespace SeverityId {
  export type Raw = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 99;
}

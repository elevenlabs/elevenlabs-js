import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipLogMessageDirection } from '../../api/types/SipLogMessageDirection';

export const SipLogMessageDirection: core.serialization.Schema<
  SipLogMessageDirection.Raw,
  ElevenLabs.SipLogMessageDirection
> = sipLogMessageDirection;

export declare namespace SipLogMessageDirection {
  export type Raw = 'in' | 'out';
}

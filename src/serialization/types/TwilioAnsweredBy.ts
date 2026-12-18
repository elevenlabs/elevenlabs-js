import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioAnsweredBy } from '../../api/types/TwilioAnsweredBy';

export const TwilioAnsweredBy: core.serialization.Schema<
  TwilioAnsweredBy.Raw,
  ElevenLabs.TwilioAnsweredBy
> = twilioAnsweredBy;

export declare namespace TwilioAnsweredBy {
  export type Raw =
    | 'human'
    | 'fax'
    | 'unknown'
    | 'machine_start'
    | 'machine_end_beep'
    | 'machine_end_silence'
    | 'machine_end_other';
}

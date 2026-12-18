import * as core from '../../core';

export const TwilioAnsweredBy = {
  Human: 'human',
  Fax: 'fax',
  Unknown: 'unknown',
  MachineStart: 'machine_start',
  MachineEndBeep: 'machine_end_beep',
  MachineEndSilence: 'machine_end_silence',
  MachineEndOther: 'machine_end_other',
} as const;

export type TwilioAnsweredBy = (typeof TwilioAnsweredBy)[keyof typeof TwilioAnsweredBy];

export const twilioAnsweredBy: core.serialization.Schema<any, TwilioAnsweredBy> =
  core.serialization.enum_([
    'human',
    'fax',
    'unknown',
    'machine_start',
    'machine_end_beep',
    'machine_end_silence',
    'machine_end_other',
  ]);

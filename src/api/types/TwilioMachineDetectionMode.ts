import * as core from '../../core';

export const TwilioMachineDetectionMode = {
  Enable: 'enable',
  DetectMessageEnd: 'detect_message_end',
} as const;

export type TwilioMachineDetectionMode =
  (typeof TwilioMachineDetectionMode)[keyof typeof TwilioMachineDetectionMode];

export const twilioMachineDetectionMode: core.serialization.Schema<
  any,
  TwilioMachineDetectionMode
> = core.serialization.enum_(['enable', 'detect_message_end']);

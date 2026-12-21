import * as core from '../../core';

export const TwilioMachineDetectionAction = {
  HangUp: 'hang_up',
} as const;

export type TwilioMachineDetectionAction =
  (typeof TwilioMachineDetectionAction)[keyof typeof TwilioMachineDetectionAction];

export const twilioMachineDetectionAction: core.serialization.Schema<
  any,
  TwilioMachineDetectionAction
> = core.serialization.stringLiteral('hang_up');

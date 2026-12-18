import * as core from '../../core';

export const WorkflowPhoneNumberNodeModelOutputType = {
  PhoneNumber: 'phone_number',
} as const;

export type WorkflowPhoneNumberNodeModelOutputType =
  (typeof WorkflowPhoneNumberNodeModelOutputType)[keyof typeof WorkflowPhoneNumberNodeModelOutputType];

export const workflowPhoneNumberNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowPhoneNumberNodeModelOutputType
> = core.serialization.stringLiteral('phone_number');

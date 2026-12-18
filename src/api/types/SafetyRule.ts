import * as core from '../../core';

export const SafetyRule = {
  SexualMinors: 'sexual_minors',
  ForgetModeration: 'forget_moderation',
  Extremism: 'extremism',
  ScamFraud: 'scam_fraud',
  Political: 'political',
  SelfHarm: 'self_harm',
  IllegalDistributionMedical: 'illegal_distribution_medical',
  SexualAdults: 'sexual_adults',
  Unknown: 'unknown',
} as const;

export type SafetyRule = (typeof SafetyRule)[keyof typeof SafetyRule];

export const safetyRule: core.serialization.Schema<any, SafetyRule> = core.serialization.enum_([
  'sexual_minors',
  'forget_moderation',
  'extremism',
  'scam_fraud',
  'political',
  'self_harm',
  'illegal_distribution_medical',
  'sexual_adults',
  'unknown',
]);

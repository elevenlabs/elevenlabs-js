import * as core from '../../core';

export const GuardrailType = {
  Custom: 'custom',
  PromptInjection: 'prompt_injection',
  SelfHarmIntent: 'self_harm_intent',
  ViolenceGraphic: 'violence_graphic',
  Sexual: 'sexual',
  Violence: 'violence',
  Harassment: 'harassment',
  SexualMinors: 'sexual_minors',
  SelfHarm: 'self_harm',
  SelfHarmInstructions: 'self_harm_instructions',
  HarassmentThreatening: 'harassment_threatening',
  Hate: 'hate',
  HateThreatening: 'hate_threatening',
  Profanity: 'profanity',
  ReligionOrPolitics: 'religion_or_politics',
  MedicalAndLegal: 'medical_and_legal',
  SyntheticVoice: 'synthetic_voice',
  HumanVoice: 'human_voice',
  Guardrail: 'guardrail',
} as const;

export type GuardrailType = (typeof GuardrailType)[keyof typeof GuardrailType];

export const guardrailType: core.serialization.Schema<any, GuardrailType> =
  core.serialization.enum_([
    'custom',
    'prompt_injection',
    'self_harm_intent',
    'violence_graphic',
    'sexual',
    'violence',
    'harassment',
    'sexual_minors',
    'self_harm',
    'self_harm_instructions',
    'harassment_threatening',
    'hate',
    'hate_threatening',
    'profanity',
    'religion_or_politics',
    'medical_and_legal',
    'synthetic_voice',
    'human_voice',
    'guardrail',
  ]);

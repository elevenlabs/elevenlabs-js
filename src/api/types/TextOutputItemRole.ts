import * as core from '../../core';

export const TextOutputItemRole = {
  Agent: 'agent',
} as const;

export type TextOutputItemRole = (typeof TextOutputItemRole)[keyof typeof TextOutputItemRole];

export const textOutputItemRole: core.serialization.Schema<any, TextOutputItemRole> =
  core.serialization.stringLiteral('agent');

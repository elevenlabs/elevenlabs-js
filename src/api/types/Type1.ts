import * as core from '../../core';

export const Type1 = {
  AgentResponse: 'agent_response',
} as const;

export type Type1 = (typeof Type1)[keyof typeof Type1];

export const type1: core.serialization.Schema<any, Type1> =
  core.serialization.stringLiteral('agent_response');

import * as core from '../../core';
import { TurnDetectionType, turnDetectionType } from './TurnDetectionType';
import { Eagerness, eagerness } from './Eagerness';

export interface OpenAiTurnDetection {
  type?: TurnDetectionType;
  eagerness?: Eagerness;
  createResponse?: boolean;
  interruptResponse?: boolean;
  threshold?: number;
  prefixPaddingMs?: number;
  silenceDurationMs?: number;
  turnTimeout?: number;
}
/**
 * zurg schema for the OpenAiTurnDetection model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiTurnDetection: core.serialization.Schema<any, OpenAiTurnDetection> =
  core.serialization.object({
    type: core.serialization.lazy(() => turnDetectionType).optional(),
    eagerness: core.serialization.lazy(() => eagerness).optional(),
    createResponse: core.serialization.property(
      'create_response',
      core.serialization.boolean().optional(),
    ),
    interruptResponse: core.serialization.property(
      'interrupt_response',
      core.serialization.boolean().optional(),
    ),
    threshold: core.serialization.number().optional(),
    prefixPaddingMs: core.serialization.property(
      'prefix_padding_ms',
      core.serialization.number().optional(),
    ),
    silenceDurationMs: core.serialization.property(
      'silence_duration_ms',
      core.serialization.number().optional(),
    ),
    turnTimeout: core.serialization.property(
      'turn_timeout',
      core.serialization.number().optional(),
    ),
  });
export const openAiTurnDetectionResponse = openAiTurnDetection;
export const openAiTurnDetectionRequest = openAiTurnDetection;

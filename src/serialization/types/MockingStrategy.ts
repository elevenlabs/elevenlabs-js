import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mockingStrategy } from '../../api/types/MockingStrategy';

export const MockingStrategy: core.serialization.Schema<
  MockingStrategy.Raw,
  ElevenLabs.MockingStrategy
> = mockingStrategy;

export declare namespace MockingStrategy {
  export type Raw = 'all' | 'selected' | 'none';
}

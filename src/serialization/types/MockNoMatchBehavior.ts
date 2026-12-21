import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mockNoMatchBehavior } from '../../api/types/MockNoMatchBehavior';

export const MockNoMatchBehavior: core.serialization.Schema<
  MockNoMatchBehavior.Raw,
  ElevenLabs.MockNoMatchBehavior
> = mockNoMatchBehavior;

export declare namespace MockNoMatchBehavior {
  export type Raw = 'call_real_tool' | 'raise_error';
}

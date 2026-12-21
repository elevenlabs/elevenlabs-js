import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { testSharingMode } from '../../api/types/TestSharingMode';

export const TestSharingMode: core.serialization.Schema<
  TestSharingMode.Raw,
  ElevenLabs.TestSharingMode
> = testSharingMode;

export declare namespace TestSharingMode {
  export type Raw = 'all' | 'shared_with_me';
}

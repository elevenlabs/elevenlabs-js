import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { testRunMetadataTestType } from '../../api/types/TestRunMetadataTestType';

export const TestRunMetadataTestType: core.serialization.Schema<
  TestRunMetadataTestType.Raw,
  ElevenLabs.TestRunMetadataTestType
> = testRunMetadataTestType;

export declare namespace TestRunMetadataTestType {
  export type Raw = 'llm' | 'tool_call' | 'simulation';
}

import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { testType } from '../../api/types/TestType';

export const TestType: core.serialization.Schema<TestType.Raw, ElevenLabs.TestType> = testType;

export declare namespace TestType {
  export type Raw = 'llm' | 'tool' | 'simulation' | 'folder';
}

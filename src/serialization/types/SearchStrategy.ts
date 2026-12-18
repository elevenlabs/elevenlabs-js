import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { searchStrategy } from '../../api/types/SearchStrategy';

export const SearchStrategy: core.serialization.Schema<
  SearchStrategy.Raw,
  ElevenLabs.SearchStrategy
> = searchStrategy;

export declare namespace SearchStrategy {
  export type Raw = 'cat' | 'keyword' | 'semantic' | 'ls';
}

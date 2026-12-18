import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getPronunciationDictionaryWithRulesResponseModelRulesItem } from '../../api/types/GetPronunciationDictionaryWithRulesResponseModelRulesItem';
import type { GetPronunciationDictionaryWithRulesResponseModelRulesItem } from './GetPronunciationDictionaryWithRulesResponseModelRulesItem';

export const GetPronunciationDictionaryWithRulesResponseModelRules: core.serialization.Schema<
  GetPronunciationDictionaryWithRulesResponseModelRules.Raw,
  ElevenLabs.GetPronunciationDictionaryWithRulesResponseModelRules
> = core.serialization.list(
  core.serialization.lazy(() => getPronunciationDictionaryWithRulesResponseModelRulesItem),
);

export declare namespace GetPronunciationDictionaryWithRulesResponseModelRules {
  export type Raw = GetPronunciationDictionaryWithRulesResponseModelRulesItem.Raw[];
}

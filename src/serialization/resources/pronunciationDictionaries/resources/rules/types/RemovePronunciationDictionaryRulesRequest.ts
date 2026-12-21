import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  removePronunciationDictionaryRulesRequestRequest,
  removePronunciationDictionaryRulesRequestResponse,
} from '../../../../../../api/resources/pronunciationDictionaries/resources/rules/types/RemovePronunciationDictionaryRulesRequest';

export const RemovePronunciationDictionaryRulesRequest: core.serialization.Schema<
  RemovePronunciationDictionaryRulesRequest.Raw,
  ElevenLabs.pronunciationDictionaries.rules.RemovePronunciationDictionaryRulesRequest
> = removePronunciationDictionaryRulesRequestResponse;

export declare namespace RemovePronunciationDictionaryRulesRequest {
  export interface Raw {
    rule_strings: string[];
  }
}

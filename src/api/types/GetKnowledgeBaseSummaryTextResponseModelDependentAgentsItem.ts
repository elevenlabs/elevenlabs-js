import * as core from '../../core';
import {
  DependentAvailableAgentIdentifier as _DependentAvailableAgentIdentifier,
  dependentAvailableAgentIdentifier,
} from './DependentAvailableAgentIdentifier';
import {
  DependentUnknownAgentIdentifier as _DependentUnknownAgentIdentifier,
  dependentUnknownAgentIdentifier,
} from './DependentUnknownAgentIdentifier';

export type GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem =
  | GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Available
  | GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Unknown;

export namespace GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem {
  export interface Available extends _DependentAvailableAgentIdentifier {
    type: 'available';
  }
  export interface Unknown extends _DependentUnknownAgentIdentifier {
    type: 'unknown';
  }
}

export const getKnowledgeBaseSummaryTextResponseModelDependentAgentsItem: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  available: core.serialization.lazyObject(
    () => dependentAvailableAgentIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unknown: core.serialization.lazyObject(
    () => dependentUnknownAgentIdentifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const getKnowledgeBaseSummaryTextResponseModelDependentAgentsItemResponse =
  getKnowledgeBaseSummaryTextResponseModelDependentAgentsItem;
export const getKnowledgeBaseSummaryTextResponseModelDependentAgentsItemRequest =
  getKnowledgeBaseSummaryTextResponseModelDependentAgentsItem;

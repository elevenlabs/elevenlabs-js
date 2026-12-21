import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryAnalysisCommonModel,
  conversationHistoryAnalysisCommonModelRequest,
  conversationHistoryAnalysisCommonModelResponse,
} from '../../../../src/api/types/ConversationHistoryAnalysisCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryAnalysisCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluationCriteriaResults', () => {
    const value = {
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dataCollectionResults', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluationCriteriaResultsList', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dataCollectionResultsList', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callSuccessScore', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callSummaryTitle', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scoped', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 'test-value',
      callSummaryTitle: 'test-value',
    } as never;
    const wire = conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryAnalysisCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string transcriptSummary', () => {
    const value = {
      evaluationCriteriaResults: {
        key: {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      },
      dataCollectionResults: {
        key: {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      },
      evaluationCriteriaResultsList: [
        {
          criteriaId: 'test-value',
          name: 'test-value',
          result: 'success',
          rationale: 'test-value',
          scoringMode: 'binary',
          score: 1,
          maxScore: 1,
        },
      ],
      dataCollectionResultsList: [
        {
          dataCollectionId: 'test-value',
          name: 'test-value',
          value: {},
          jsonSchema: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
          rationale: 'test-value',
        },
      ],
      callSuccessful: 'success',
      callSuccessScore: 1,
      transcriptSummary: 42,
      callSummaryTitle: 'test-value',
      scoped: [
        {
          scope: 'conversation',
          sourceAgentId: 'test-value',
          sourceBranchId: 'test-value',
          evaluationCriteriaResults: {
            key: {
              criteriaId: 'test-value',
              name: 'test-value',
              result: 'success',
              rationale: 'test-value',
              score: 1,
              maxScore: 1,
            },
          },
          dataCollectionResults: {
            key: {
              dataCollectionId: 'test-value',
              name: 'test-value',
              value: {},
              rationale: 'test-value',
            },
          },
          successful: 'success',
          successScore: 1,
        },
      ],
    } as unknown;
    expect(() => conversationHistoryAnalysisCommonModelRequest.jsonOrThrow(value)).toThrow();
  });
});

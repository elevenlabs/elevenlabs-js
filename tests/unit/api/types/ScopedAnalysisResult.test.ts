import { describe, it, expect } from '@jest/globals';
import {
  scopedAnalysisResult,
  scopedAnalysisResultRequest,
  scopedAnalysisResultResponse,
} from '../../../../src/api/types/ScopedAnalysisResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ScopedAnalysisResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      scope: 'conversation',
      sourceAgentId: 'test-value',
      sourceBranchId: 'test-value',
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
      successful: 'success',
      successScore: 1,
    } as never;
    const wire = scopedAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = scopedAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceBranchId', () => {
    const value = {
      scope: 'conversation',
      sourceAgentId: 'test-value',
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
      successful: 'success',
      successScore: 1,
    } as never;
    const wire = scopedAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = scopedAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluationCriteriaResults', () => {
    const value = {
      scope: 'conversation',
      sourceAgentId: 'test-value',
      sourceBranchId: 'test-value',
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
      successful: 'success',
      successScore: 1,
    } as never;
    const wire = scopedAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = scopedAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dataCollectionResults', () => {
    const value = {
      scope: 'conversation',
      sourceAgentId: 'test-value',
      sourceBranchId: 'test-value',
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
      successful: 'success',
      successScore: 1,
    } as never;
    const wire = scopedAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = scopedAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit successScore', () => {
    const value = {
      scope: 'conversation',
      sourceAgentId: 'test-value',
      sourceBranchId: 'test-value',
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
      successful: 'success',
    } as never;
    const wire = scopedAnalysisResultRequest.jsonOrThrow(value);
    const roundTripped = scopedAnalysisResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceAgentId', () => {
    const value = {
      scope: 'conversation',
      sourceAgentId: 42,
      sourceBranchId: 'test-value',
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
      successful: 'success',
      successScore: 1,
    } as unknown;
    expect(() => scopedAnalysisResultRequest.jsonOrThrow(value)).toThrow();
  });
});

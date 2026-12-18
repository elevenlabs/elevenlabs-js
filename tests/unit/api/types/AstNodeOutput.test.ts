import { describe, it, expect } from '@jest/globals';
import {
  astNodeOutput,
  astNodeOutputRequest,
  astNodeOutputResponse,
} from '../../../../src/api/types/AstNodeOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstNodeOutput', () => {
  it('accepts branch: AstStringNodeOutput', () => {
    const value = { type: 'string_literal', value: 'test-value' } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNumberNodeOutput', () => {
    const value = { type: 'number_literal', value: 1 } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstBooleanNodeOutput', () => {
    const value = { type: 'boolean_literal', value: true } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNullNodeOutput', () => {
    const value = { type: 'null_literal' } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstllmNodeOutput', () => {
    const value = {
      type: 'llm',
      valueSchema: { type: 'boolean', description: 'test-value', enum: ['test-value'] },
      prompt: 'test-value',
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstDynamicVariableNodeOutput', () => {
    const value = { type: 'dynamic_variable', name: 'test-value' } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstOrOperatorNodeOutput', () => {
    const value = {
      type: 'or_operator',
      children: [{ type: 'string_literal', value: 'test-value' }],
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstAndOperatorNodeOutput', () => {
    const value = {
      type: 'and_operator',
      children: [{ type: 'string_literal', value: 'test-value' }],
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstEqualsOperatorNodeOutput', () => {
    const value = {
      type: 'eq_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNotEqualsOperatorNodeOutput', () => {
    const value = {
      type: 'neq_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstGreaterThanOperatorNodeOutput', () => {
    const value = {
      type: 'gt_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstLessThanOperatorNodeOutput', () => {
    const value = {
      type: 'lt_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstGreaterThanOrEqualsOperatorNodeOutput', () => {
    const value = {
      type: 'gte_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstLessThanOrEqualsOperatorNodeOutput', () => {
    const value = {
      type: 'lte_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstAdditionOperatorNodeOutput', () => {
    const value = {
      type: 'add_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstSubtractionOperatorNodeOutput', () => {
    const value = {
      type: 'sub_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstMultiplicationOperatorNodeOutput', () => {
    const value = {
      type: 'mul_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstDivisionOperatorNodeOutput', () => {
    const value = {
      type: 'div_operator',
      left: { type: 'string_literal', value: 'test-value' },
      right: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstConditionalOperatorNodeOutput', () => {
    const value = {
      type: 'conditional_operator',
      condition: { type: 'string_literal', value: 'test-value' },
      trueExpression: { type: 'string_literal', value: 'test-value' },
      falseExpression: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      astNodeOutputResponse.parseOrThrow(astNodeOutputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});

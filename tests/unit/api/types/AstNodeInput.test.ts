import { describe, it, expect } from '@jest/globals';
import {
  astNodeInput,
  astNodeInputRequest,
  astNodeInputResponse,
} from '../../../../src/api/types/AstNodeInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AstNodeInput', () => {
  it('accepts branch: AstStringNodeInput', () => {
    const value = { value: 'test-value', type: 'string_literal' } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNumberNodeInput', () => {
    const value = { value: 1, type: 'number_literal' } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstBooleanNodeInput', () => {
    const value = { value: true, type: 'boolean_literal' } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNullNodeInput', () => {
    const value = { type: 'null_literal' } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNodeInputLlm', () => {
    const value = {
      valueSchema: { type: 'boolean', description: 'test-value', enum: ['test-value'] },
      prompt: 'test-value',
      type: 'llm',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstDynamicVariableNodeInput', () => {
    const value = { name: 'test-value', type: 'dynamic_variable' } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstOrOperatorNodeInput', () => {
    const value = {
      children: [{ value: 'test-value', type: 'string_literal' }],
      type: 'or_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstAndOperatorNodeInput', () => {
    const value = {
      children: [{ value: 'test-value', type: 'string_literal' }],
      type: 'and_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstEqualsOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'eq_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstNotEqualsOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'neq_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstGreaterThanOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'gt_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstLessThanOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'lt_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstGreaterThanOrEqualsOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'gte_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstLessThanOrEqualsOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'lte_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstAdditionOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'add_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstSubtractionOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'sub_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstMultiplicationOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'mul_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstDivisionOperatorNodeInput', () => {
    const value = {
      left: { value: 'test-value', type: 'string_literal' },
      right: { value: 'test-value', type: 'string_literal' },
      type: 'div_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AstConditionalOperatorNodeInput', () => {
    const value = {
      condition: { value: 'test-value', type: 'string_literal' },
      trueExpression: { value: 'test-value', type: 'string_literal' },
      falseExpression: { value: 'test-value', type: 'string_literal' },
      type: 'conditional_operator',
    } as never;
    expect(() =>
      astNodeInputResponse.parseOrThrow(astNodeInputRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});

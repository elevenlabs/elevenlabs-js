import * as core from '../../core';
import {
  AstStringNodeOutput as _AstStringNodeOutput,
  astStringNodeOutput,
} from './AstStringNodeOutput';
import {
  AstNumberNodeOutput as _AstNumberNodeOutput,
  astNumberNodeOutput,
} from './AstNumberNodeOutput';
import {
  AstBooleanNodeOutput as _AstBooleanNodeOutput,
  astBooleanNodeOutput,
} from './AstBooleanNodeOutput';
import { AstNullNodeOutput as _AstNullNodeOutput, astNullNodeOutput } from './AstNullNodeOutput';
import { AstllmNodeOutput as _AstllmNodeOutput, astllmNodeOutput } from './AstllmNodeOutput';
import {
  AstDynamicVariableNodeOutput as _AstDynamicVariableNodeOutput,
  astDynamicVariableNodeOutput,
} from './AstDynamicVariableNodeOutput';
import {
  AstOrOperatorNodeOutput as _AstOrOperatorNodeOutput,
  astOrOperatorNodeOutput,
} from './AstOrOperatorNodeOutput';
import {
  AstAndOperatorNodeOutput as _AstAndOperatorNodeOutput,
  astAndOperatorNodeOutput,
} from './AstAndOperatorNodeOutput';
import {
  AstEqualsOperatorNodeOutput as _AstEqualsOperatorNodeOutput,
  astEqualsOperatorNodeOutput,
} from './AstEqualsOperatorNodeOutput';
import {
  AstNotEqualsOperatorNodeOutput as _AstNotEqualsOperatorNodeOutput,
  astNotEqualsOperatorNodeOutput,
} from './AstNotEqualsOperatorNodeOutput';
import {
  AstGreaterThanOperatorNodeOutput as _AstGreaterThanOperatorNodeOutput,
  astGreaterThanOperatorNodeOutput,
} from './AstGreaterThanOperatorNodeOutput';
import {
  AstLessThanOperatorNodeOutput as _AstLessThanOperatorNodeOutput,
  astLessThanOperatorNodeOutput,
} from './AstLessThanOperatorNodeOutput';
import {
  AstGreaterThanOrEqualsOperatorNodeOutput as _AstGreaterThanOrEqualsOperatorNodeOutput,
  astGreaterThanOrEqualsOperatorNodeOutput,
} from './AstGreaterThanOrEqualsOperatorNodeOutput';
import {
  AstLessThanOrEqualsOperatorNodeOutput as _AstLessThanOrEqualsOperatorNodeOutput,
  astLessThanOrEqualsOperatorNodeOutput,
} from './AstLessThanOrEqualsOperatorNodeOutput';
import {
  AstAdditionOperatorNodeOutput as _AstAdditionOperatorNodeOutput,
  astAdditionOperatorNodeOutput,
} from './AstAdditionOperatorNodeOutput';
import {
  AstSubtractionOperatorNodeOutput as _AstSubtractionOperatorNodeOutput,
  astSubtractionOperatorNodeOutput,
} from './AstSubtractionOperatorNodeOutput';
import {
  AstMultiplicationOperatorNodeOutput as _AstMultiplicationOperatorNodeOutput,
  astMultiplicationOperatorNodeOutput,
} from './AstMultiplicationOperatorNodeOutput';
import {
  AstDivisionOperatorNodeOutput as _AstDivisionOperatorNodeOutput,
  astDivisionOperatorNodeOutput,
} from './AstDivisionOperatorNodeOutput';
import {
  AstConditionalOperatorNodeOutput as _AstConditionalOperatorNodeOutput,
  astConditionalOperatorNodeOutput,
} from './AstConditionalOperatorNodeOutput';

export type AstNodeOutput =
  | AstNodeOutput.StringLiteral
  | AstNodeOutput.NumberLiteral
  | AstNodeOutput.BooleanLiteral
  | AstNodeOutput.NullLiteral
  | AstNodeOutput.Llm
  | AstNodeOutput.DynamicVariable
  | AstNodeOutput.OrOperator
  | AstNodeOutput.AndOperator
  | AstNodeOutput.EqOperator
  | AstNodeOutput.NeqOperator
  | AstNodeOutput.GtOperator
  | AstNodeOutput.LtOperator
  | AstNodeOutput.GteOperator
  | AstNodeOutput.LteOperator
  | AstNodeOutput.AddOperator
  | AstNodeOutput.SubOperator
  | AstNodeOutput.MulOperator
  | AstNodeOutput.DivOperator
  | AstNodeOutput.ConditionalOperator;

export namespace AstNodeOutput {
  export interface StringLiteral extends _AstStringNodeOutput {
    type: 'string_literal';
  }
  export interface NumberLiteral extends _AstNumberNodeOutput {
    type: 'number_literal';
  }
  export interface BooleanLiteral extends _AstBooleanNodeOutput {
    type: 'boolean_literal';
  }
  export interface NullLiteral extends _AstNullNodeOutput {
    type: 'null_literal';
  }
  export interface Llm extends _AstllmNodeOutput {
    type: 'llm';
  }
  export interface DynamicVariable extends _AstDynamicVariableNodeOutput {
    type: 'dynamic_variable';
  }
  export interface OrOperator extends _AstOrOperatorNodeOutput {
    type: 'or_operator';
  }
  export interface AndOperator extends _AstAndOperatorNodeOutput {
    type: 'and_operator';
  }
  export interface EqOperator extends _AstEqualsOperatorNodeOutput {
    type: 'eq_operator';
  }
  export interface NeqOperator extends _AstNotEqualsOperatorNodeOutput {
    type: 'neq_operator';
  }
  export interface GtOperator extends _AstGreaterThanOperatorNodeOutput {
    type: 'gt_operator';
  }
  export interface LtOperator extends _AstLessThanOperatorNodeOutput {
    type: 'lt_operator';
  }
  export interface GteOperator extends _AstGreaterThanOrEqualsOperatorNodeOutput {
    type: 'gte_operator';
  }
  export interface LteOperator extends _AstLessThanOrEqualsOperatorNodeOutput {
    type: 'lte_operator';
  }
  export interface AddOperator extends _AstAdditionOperatorNodeOutput {
    type: 'add_operator';
  }
  export interface SubOperator extends _AstSubtractionOperatorNodeOutput {
    type: 'sub_operator';
  }
  export interface MulOperator extends _AstMultiplicationOperatorNodeOutput {
    type: 'mul_operator';
  }
  export interface DivOperator extends _AstDivisionOperatorNodeOutput {
    type: 'div_operator';
  }
  export interface ConditionalOperator extends _AstConditionalOperatorNodeOutput {
    type: 'conditional_operator';
  }
}

export const astNodeOutput: core.serialization.Schema<any, AstNodeOutput> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    string_literal: core.serialization.lazyObject(
      () => astStringNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    number_literal: core.serialization.lazyObject(
      () => astNumberNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    boolean_literal: core.serialization.lazyObject(
      () => astBooleanNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    null_literal: core.serialization.lazyObject(
      () => astNullNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    llm: core.serialization.lazyObject(
      () => astllmNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    dynamic_variable: core.serialization.lazyObject(
      () => astDynamicVariableNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    or_operator: core.serialization.lazyObject(
      () => astOrOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    and_operator: core.serialization.lazyObject(
      () => astAndOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    eq_operator: core.serialization.lazyObject(
      () => astEqualsOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    neq_operator: core.serialization.lazyObject(
      () => astNotEqualsOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    gt_operator: core.serialization.lazyObject(
      () =>
        astGreaterThanOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    lt_operator: core.serialization.lazyObject(
      () => astLessThanOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    gte_operator: core.serialization.lazyObject(
      () =>
        astGreaterThanOrEqualsOperatorNodeOutput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    lte_operator: core.serialization.lazyObject(
      () =>
        astLessThanOrEqualsOperatorNodeOutput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    add_operator: core.serialization.lazyObject(
      () => astAdditionOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    sub_operator: core.serialization.lazyObject(
      () =>
        astSubtractionOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    mul_operator: core.serialization.lazyObject(
      () =>
        astMultiplicationOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    div_operator: core.serialization.lazyObject(
      () => astDivisionOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    conditional_operator: core.serialization.lazyObject(
      () =>
        astConditionalOperatorNodeOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const astNodeOutputResponse = astNodeOutput;
export const astNodeOutputRequest = astNodeOutput;

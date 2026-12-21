import * as core from '../../core';
import {
  AstStringNodeInput as _AstStringNodeInput,
  astStringNodeInput,
} from './AstStringNodeInput';
import {
  AstNumberNodeInput as _AstNumberNodeInput,
  astNumberNodeInput,
} from './AstNumberNodeInput';
import {
  AstBooleanNodeInput as _AstBooleanNodeInput,
  astBooleanNodeInput,
} from './AstBooleanNodeInput';
import { AstNullNodeInput as _AstNullNodeInput, astNullNodeInput } from './AstNullNodeInput';
import { AstNodeInputLlm as _AstNodeInputLlm, astNodeInputLlm } from './AstNodeInputLlm';
import {
  AstDynamicVariableNodeInput as _AstDynamicVariableNodeInput,
  astDynamicVariableNodeInput,
} from './AstDynamicVariableNodeInput';
import {
  AstOrOperatorNodeInput as _AstOrOperatorNodeInput,
  astOrOperatorNodeInput,
} from './AstOrOperatorNodeInput';
import {
  AstAndOperatorNodeInput as _AstAndOperatorNodeInput,
  astAndOperatorNodeInput,
} from './AstAndOperatorNodeInput';
import {
  AstEqualsOperatorNodeInput as _AstEqualsOperatorNodeInput,
  astEqualsOperatorNodeInput,
} from './AstEqualsOperatorNodeInput';
import {
  AstNotEqualsOperatorNodeInput as _AstNotEqualsOperatorNodeInput,
  astNotEqualsOperatorNodeInput,
} from './AstNotEqualsOperatorNodeInput';
import {
  AstGreaterThanOperatorNodeInput as _AstGreaterThanOperatorNodeInput,
  astGreaterThanOperatorNodeInput,
} from './AstGreaterThanOperatorNodeInput';
import {
  AstLessThanOperatorNodeInput as _AstLessThanOperatorNodeInput,
  astLessThanOperatorNodeInput,
} from './AstLessThanOperatorNodeInput';
import {
  AstGreaterThanOrEqualsOperatorNodeInput as _AstGreaterThanOrEqualsOperatorNodeInput,
  astGreaterThanOrEqualsOperatorNodeInput,
} from './AstGreaterThanOrEqualsOperatorNodeInput';
import {
  AstLessThanOrEqualsOperatorNodeInput as _AstLessThanOrEqualsOperatorNodeInput,
  astLessThanOrEqualsOperatorNodeInput,
} from './AstLessThanOrEqualsOperatorNodeInput';
import {
  AstAdditionOperatorNodeInput as _AstAdditionOperatorNodeInput,
  astAdditionOperatorNodeInput,
} from './AstAdditionOperatorNodeInput';
import {
  AstSubtractionOperatorNodeInput as _AstSubtractionOperatorNodeInput,
  astSubtractionOperatorNodeInput,
} from './AstSubtractionOperatorNodeInput';
import {
  AstMultiplicationOperatorNodeInput as _AstMultiplicationOperatorNodeInput,
  astMultiplicationOperatorNodeInput,
} from './AstMultiplicationOperatorNodeInput';
import {
  AstDivisionOperatorNodeInput as _AstDivisionOperatorNodeInput,
  astDivisionOperatorNodeInput,
} from './AstDivisionOperatorNodeInput';
import {
  AstConditionalOperatorNodeInput as _AstConditionalOperatorNodeInput,
  astConditionalOperatorNodeInput,
} from './AstConditionalOperatorNodeInput';

export type AstNodeInput =
  | AstNodeInput.StringLiteral
  | AstNodeInput.NumberLiteral
  | AstNodeInput.BooleanLiteral
  | AstNodeInput.NullLiteral
  | AstNodeInput.Llm
  | AstNodeInput.DynamicVariable
  | AstNodeInput.OrOperator
  | AstNodeInput.AndOperator
  | AstNodeInput.EqOperator
  | AstNodeInput.NeqOperator
  | AstNodeInput.GtOperator
  | AstNodeInput.LtOperator
  | AstNodeInput.GteOperator
  | AstNodeInput.LteOperator
  | AstNodeInput.AddOperator
  | AstNodeInput.SubOperator
  | AstNodeInput.MulOperator
  | AstNodeInput.DivOperator
  | AstNodeInput.ConditionalOperator;

export namespace AstNodeInput {
  export interface StringLiteral extends _AstStringNodeInput {
    type: 'string_literal';
  }
  export interface NumberLiteral extends _AstNumberNodeInput {
    type: 'number_literal';
  }
  export interface BooleanLiteral extends _AstBooleanNodeInput {
    type: 'boolean_literal';
  }
  export interface NullLiteral extends _AstNullNodeInput {
    type: 'null_literal';
  }
  export interface Llm extends _AstNodeInputLlm {
    type: 'llm';
  }
  export interface DynamicVariable extends _AstDynamicVariableNodeInput {
    type: 'dynamic_variable';
  }
  export interface OrOperator extends _AstOrOperatorNodeInput {
    type: 'or_operator';
  }
  export interface AndOperator extends _AstAndOperatorNodeInput {
    type: 'and_operator';
  }
  export interface EqOperator extends _AstEqualsOperatorNodeInput {
    type: 'eq_operator';
  }
  export interface NeqOperator extends _AstNotEqualsOperatorNodeInput {
    type: 'neq_operator';
  }
  export interface GtOperator extends _AstGreaterThanOperatorNodeInput {
    type: 'gt_operator';
  }
  export interface LtOperator extends _AstLessThanOperatorNodeInput {
    type: 'lt_operator';
  }
  export interface GteOperator extends _AstGreaterThanOrEqualsOperatorNodeInput {
    type: 'gte_operator';
  }
  export interface LteOperator extends _AstLessThanOrEqualsOperatorNodeInput {
    type: 'lte_operator';
  }
  export interface AddOperator extends _AstAdditionOperatorNodeInput {
    type: 'add_operator';
  }
  export interface SubOperator extends _AstSubtractionOperatorNodeInput {
    type: 'sub_operator';
  }
  export interface MulOperator extends _AstMultiplicationOperatorNodeInput {
    type: 'mul_operator';
  }
  export interface DivOperator extends _AstDivisionOperatorNodeInput {
    type: 'div_operator';
  }
  export interface ConditionalOperator extends _AstConditionalOperatorNodeInput {
    type: 'conditional_operator';
  }
}

export const astNodeInput: core.serialization.Schema<any, AstNodeInput> = core.serialization.union(
  core.serialization.discriminant('type', 'type'),
  {
    string_literal: core.serialization.lazyObject(
      () => astStringNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    number_literal: core.serialization.lazyObject(
      () => astNumberNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    boolean_literal: core.serialization.lazyObject(
      () => astBooleanNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    null_literal: core.serialization.lazyObject(
      () => astNullNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    llm: core.serialization.lazyObject(
      () => astNodeInputLlm as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    dynamic_variable: core.serialization.lazyObject(
      () => astDynamicVariableNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    or_operator: core.serialization.lazyObject(
      () => astOrOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    and_operator: core.serialization.lazyObject(
      () => astAndOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    eq_operator: core.serialization.lazyObject(
      () => astEqualsOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    neq_operator: core.serialization.lazyObject(
      () => astNotEqualsOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    gt_operator: core.serialization.lazyObject(
      () => astGreaterThanOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    lt_operator: core.serialization.lazyObject(
      () => astLessThanOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    gte_operator: core.serialization.lazyObject(
      () =>
        astGreaterThanOrEqualsOperatorNodeInput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    lte_operator: core.serialization.lazyObject(
      () =>
        astLessThanOrEqualsOperatorNodeInput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    add_operator: core.serialization.lazyObject(
      () => astAdditionOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    sub_operator: core.serialization.lazyObject(
      () => astSubtractionOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    mul_operator: core.serialization.lazyObject(
      () =>
        astMultiplicationOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    div_operator: core.serialization.lazyObject(
      () => astDivisionOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    conditional_operator: core.serialization.lazyObject(
      () => astConditionalOperatorNodeInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  },
);
export const astNodeInputResponse = astNodeInput;
export const astNodeInputRequest = astNodeInput;

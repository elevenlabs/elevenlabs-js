import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astNodeInputRequest, astNodeInputResponse } from '../../api/types/AstNodeInput';
import type { AstAdditionOperatorNodeInput as _AstAdditionOperatorNodeInput } from './AstAdditionOperatorNodeInput';
import type { AstAndOperatorNodeInput as _AstAndOperatorNodeInput } from './AstAndOperatorNodeInput';
import type { AstBooleanNodeInput as _AstBooleanNodeInput } from './AstBooleanNodeInput';
import type { AstConditionalOperatorNodeInput as _AstConditionalOperatorNodeInput } from './AstConditionalOperatorNodeInput';
import type { AstDivisionOperatorNodeInput as _AstDivisionOperatorNodeInput } from './AstDivisionOperatorNodeInput';
import type { AstDynamicVariableNodeInput as _AstDynamicVariableNodeInput } from './AstDynamicVariableNodeInput';
import type { AstEqualsOperatorNodeInput as _AstEqualsOperatorNodeInput } from './AstEqualsOperatorNodeInput';
import type { AstGreaterThanOperatorNodeInput as _AstGreaterThanOperatorNodeInput } from './AstGreaterThanOperatorNodeInput';
import type { AstGreaterThanOrEqualsOperatorNodeInput as _AstGreaterThanOrEqualsOperatorNodeInput } from './AstGreaterThanOrEqualsOperatorNodeInput';
import type { AstLessThanOperatorNodeInput as _AstLessThanOperatorNodeInput } from './AstLessThanOperatorNodeInput';
import type { AstLessThanOrEqualsOperatorNodeInput as _AstLessThanOrEqualsOperatorNodeInput } from './AstLessThanOrEqualsOperatorNodeInput';
import type { AstMultiplicationOperatorNodeInput as _AstMultiplicationOperatorNodeInput } from './AstMultiplicationOperatorNodeInput';
import type { AstNodeInputLlm as _AstNodeInputLlm } from './AstNodeInputLlm';
import type { AstNotEqualsOperatorNodeInput as _AstNotEqualsOperatorNodeInput } from './AstNotEqualsOperatorNodeInput';
import type { AstNullNodeInput as _AstNullNodeInput } from './AstNullNodeInput';
import type { AstNumberNodeInput as _AstNumberNodeInput } from './AstNumberNodeInput';
import type { AstOrOperatorNodeInput as _AstOrOperatorNodeInput } from './AstOrOperatorNodeInput';
import type { AstStringNodeInput as _AstStringNodeInput } from './AstStringNodeInput';
import type { AstSubtractionOperatorNodeInput as _AstSubtractionOperatorNodeInput } from './AstSubtractionOperatorNodeInput';

export const AstNodeInput: core.serialization.Schema<AstNodeInput.Raw, ElevenLabs.AstNodeInput> =
  astNodeInputResponse;

export declare namespace AstNodeInput {
  export type Raw =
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

  export interface StringLiteral extends _AstStringNodeInput.Raw {
    type: 'string_literal';
  }
  export interface NumberLiteral extends _AstNumberNodeInput.Raw {
    type: 'number_literal';
  }
  export interface BooleanLiteral extends _AstBooleanNodeInput.Raw {
    type: 'boolean_literal';
  }
  export interface NullLiteral extends _AstNullNodeInput.Raw {
    type: 'null_literal';
  }
  export interface Llm extends _AstNodeInputLlm.Raw {
    type: 'llm';
  }
  export interface DynamicVariable extends _AstDynamicVariableNodeInput.Raw {
    type: 'dynamic_variable';
  }
  export interface OrOperator extends _AstOrOperatorNodeInput.Raw {
    type: 'or_operator';
  }
  export interface AndOperator extends _AstAndOperatorNodeInput.Raw {
    type: 'and_operator';
  }
  export interface EqOperator extends _AstEqualsOperatorNodeInput.Raw {
    type: 'eq_operator';
  }
  export interface NeqOperator extends _AstNotEqualsOperatorNodeInput.Raw {
    type: 'neq_operator';
  }
  export interface GtOperator extends _AstGreaterThanOperatorNodeInput.Raw {
    type: 'gt_operator';
  }
  export interface LtOperator extends _AstLessThanOperatorNodeInput.Raw {
    type: 'lt_operator';
  }
  export interface GteOperator extends _AstGreaterThanOrEqualsOperatorNodeInput.Raw {
    type: 'gte_operator';
  }
  export interface LteOperator extends _AstLessThanOrEqualsOperatorNodeInput.Raw {
    type: 'lte_operator';
  }
  export interface AddOperator extends _AstAdditionOperatorNodeInput.Raw {
    type: 'add_operator';
  }
  export interface SubOperator extends _AstSubtractionOperatorNodeInput.Raw {
    type: 'sub_operator';
  }
  export interface MulOperator extends _AstMultiplicationOperatorNodeInput.Raw {
    type: 'mul_operator';
  }
  export interface DivOperator extends _AstDivisionOperatorNodeInput.Raw {
    type: 'div_operator';
  }
  export interface ConditionalOperator extends _AstConditionalOperatorNodeInput.Raw {
    type: 'conditional_operator';
  }
}

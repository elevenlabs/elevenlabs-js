import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astNodeOutputRequest, astNodeOutputResponse } from '../../api/types/AstNodeOutput';
import type { AstAdditionOperatorNodeOutput as _AstAdditionOperatorNodeOutput } from './AstAdditionOperatorNodeOutput';
import type { AstAndOperatorNodeOutput as _AstAndOperatorNodeOutput } from './AstAndOperatorNodeOutput';
import type { AstBooleanNodeOutput as _AstBooleanNodeOutput } from './AstBooleanNodeOutput';
import type { AstConditionalOperatorNodeOutput as _AstConditionalOperatorNodeOutput } from './AstConditionalOperatorNodeOutput';
import type { AstDivisionOperatorNodeOutput as _AstDivisionOperatorNodeOutput } from './AstDivisionOperatorNodeOutput';
import type { AstDynamicVariableNodeOutput as _AstDynamicVariableNodeOutput } from './AstDynamicVariableNodeOutput';
import type { AstEqualsOperatorNodeOutput as _AstEqualsOperatorNodeOutput } from './AstEqualsOperatorNodeOutput';
import type { AstGreaterThanOperatorNodeOutput as _AstGreaterThanOperatorNodeOutput } from './AstGreaterThanOperatorNodeOutput';
import type { AstGreaterThanOrEqualsOperatorNodeOutput as _AstGreaterThanOrEqualsOperatorNodeOutput } from './AstGreaterThanOrEqualsOperatorNodeOutput';
import type { AstLessThanOperatorNodeOutput as _AstLessThanOperatorNodeOutput } from './AstLessThanOperatorNodeOutput';
import type { AstLessThanOrEqualsOperatorNodeOutput as _AstLessThanOrEqualsOperatorNodeOutput } from './AstLessThanOrEqualsOperatorNodeOutput';
import type { AstMultiplicationOperatorNodeOutput as _AstMultiplicationOperatorNodeOutput } from './AstMultiplicationOperatorNodeOutput';
import type { AstNotEqualsOperatorNodeOutput as _AstNotEqualsOperatorNodeOutput } from './AstNotEqualsOperatorNodeOutput';
import type { AstNullNodeOutput as _AstNullNodeOutput } from './AstNullNodeOutput';
import type { AstNumberNodeOutput as _AstNumberNodeOutput } from './AstNumberNodeOutput';
import type { AstOrOperatorNodeOutput as _AstOrOperatorNodeOutput } from './AstOrOperatorNodeOutput';
import type { AstStringNodeOutput as _AstStringNodeOutput } from './AstStringNodeOutput';
import type { AstSubtractionOperatorNodeOutput as _AstSubtractionOperatorNodeOutput } from './AstSubtractionOperatorNodeOutput';
import type { AstllmNodeOutput as _AstllmNodeOutput } from './AstllmNodeOutput';

export const AstNodeOutput: core.serialization.Schema<AstNodeOutput.Raw, ElevenLabs.AstNodeOutput> =
  astNodeOutputResponse;

export declare namespace AstNodeOutput {
  export type Raw =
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

  export interface StringLiteral extends _AstStringNodeOutput.Raw {
    type: 'string_literal';
  }
  export interface NumberLiteral extends _AstNumberNodeOutput.Raw {
    type: 'number_literal';
  }
  export interface BooleanLiteral extends _AstBooleanNodeOutput.Raw {
    type: 'boolean_literal';
  }
  export interface NullLiteral extends _AstNullNodeOutput.Raw {
    type: 'null_literal';
  }
  export interface Llm extends _AstllmNodeOutput.Raw {
    type: 'llm';
  }
  export interface DynamicVariable extends _AstDynamicVariableNodeOutput.Raw {
    type: 'dynamic_variable';
  }
  export interface OrOperator extends _AstOrOperatorNodeOutput.Raw {
    type: 'or_operator';
  }
  export interface AndOperator extends _AstAndOperatorNodeOutput.Raw {
    type: 'and_operator';
  }
  export interface EqOperator extends _AstEqualsOperatorNodeOutput.Raw {
    type: 'eq_operator';
  }
  export interface NeqOperator extends _AstNotEqualsOperatorNodeOutput.Raw {
    type: 'neq_operator';
  }
  export interface GtOperator extends _AstGreaterThanOperatorNodeOutput.Raw {
    type: 'gt_operator';
  }
  export interface LtOperator extends _AstLessThanOperatorNodeOutput.Raw {
    type: 'lt_operator';
  }
  export interface GteOperator extends _AstGreaterThanOrEqualsOperatorNodeOutput.Raw {
    type: 'gte_operator';
  }
  export interface LteOperator extends _AstLessThanOrEqualsOperatorNodeOutput.Raw {
    type: 'lte_operator';
  }
  export interface AddOperator extends _AstAdditionOperatorNodeOutput.Raw {
    type: 'add_operator';
  }
  export interface SubOperator extends _AstSubtractionOperatorNodeOutput.Raw {
    type: 'sub_operator';
  }
  export interface MulOperator extends _AstMultiplicationOperatorNodeOutput.Raw {
    type: 'mul_operator';
  }
  export interface DivOperator extends _AstDivisionOperatorNodeOutput.Raw {
    type: 'div_operator';
  }
  export interface ConditionalOperator extends _AstConditionalOperatorNodeOutput.Raw {
    type: 'conditional_operator';
  }
}

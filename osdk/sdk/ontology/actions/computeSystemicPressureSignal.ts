import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeSystemicPressureSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregatedScore: {
      displayName: 'AggregatedScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contributingPressureCount: {
      displayName: 'ContributingPressureCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pressureId: {
      displayName: 'PressureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalCategory: {
      displayName: 'SignalCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Aggregates multiple ecological pressures into a systemic signal for organism-level health assessment.
   */
  export interface Params {
    readonly aggregatedScore: ActionParam.PrimitiveType<'double'>;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contributingPressureCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pressureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalCategory: ActionParam.PrimitiveType<'string'>;

    readonly signalId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates multiple ecological pressures into a systemic signal for organism-level health assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeSystemicPressureSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeSystemicPressureSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates multiple ecological pressures into a systemic signal for organism-level health assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} aggregatedScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"integer">} contributingPressureCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} [pressureId]
 * @param {ActionParam.PrimitiveType<"string">} signalCategory
 * @param {ActionParam.PrimitiveType<"string">} signalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSystemicPressureSignal extends ActionDefinition<computeSystemicPressureSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSystemicPressureSignal';
    description: 'Aggregates multiple ecological pressures into a systemic signal for organism-level health assessment.';
    displayName: 'Compute Systemic Pressure Signal';
    modifiedEntities: {
      SystemicPressureSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: computeSystemicPressureSignal.ParamsDefinition;
    rid: 'ri.action.compute-systemic-pressure-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-systemic-pressure-signal';

    signatures: computeSystemicPressureSignal.Signatures;
  };
  apiName: 'computeSystemicPressureSignal';
  type: 'action';
  unsanitizedApiName: 'compute-systemic-pressure-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeSystemicPressureSignal: computeSystemicPressureSignal = {
  apiName: 'computeSystemicPressureSignal',
  type: 'action',
  unsanitizedApiName: 'compute-systemic-pressure-signal',
  osdkMetadata: $osdkMetadata,
};

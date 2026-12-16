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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    computationTimestamp: {
      displayName: 'ComputationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isThresholdExceeded: {
      displayName: 'IsThresholdExceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pressureCount: {
      displayName: 'PressureCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pressureId: {
      displayName: 'PressureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalCategory: {
      displayName: 'SignalCategory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalStrength: {
      displayName: 'SignalStrength';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Computes an aggregate systemic pressure signal from multiple ecological pressures across biomes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly computationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isThresholdExceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressureCount: ActionParam.PrimitiveType<'integer'>;

    readonly pressureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalId: ActionParam.PrimitiveType<'string'>;

    readonly signalStrength: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes an aggregate systemic pressure signal from multiple ecological pressures across biomes.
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
 * Computes an aggregate systemic pressure signal from multiple ecological pressures across biomes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} computationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isThresholdExceeded]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} pressureCount
 * @param {ActionParam.PrimitiveType<"string">} [pressureId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [signalCategory]
 * @param {ActionParam.PrimitiveType<"string">} signalId
 * @param {ActionParam.PrimitiveType<"double">} signalStrength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSystemicPressureSignal extends ActionDefinition<computeSystemicPressureSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSystemicPressureSignal';
    description: 'Computes an aggregate systemic pressure signal from multiple ecological pressures across biomes.';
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

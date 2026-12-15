import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace detectEcologicalPressure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedBiomeCount: {
      displayName: 'AffectedBiomeCount';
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
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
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
    isRoutedToRestoration: {
      displayName: 'IsRoutedToRestoration';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pressureId: {
      displayName: 'PressureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pressureType: {
      displayName: 'PressureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityScore: {
      displayName: 'SeverityScore';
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
   * Aggregates species observations into an ecological pressure record with a normalized severity score.
   */
  export interface Params {
    readonly affectedBiomeCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoutedToRestoration?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pressureId: ActionParam.PrimitiveType<'string'>;

    readonly pressureType: ActionParam.PrimitiveType<'string'>;

    readonly severityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates species observations into an ecological pressure record with a normalized severity score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: detectEcologicalPressure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<detectEcologicalPressure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates species observations into an ecological pressure record with a normalized severity score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedBiomeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoutedToRestoration]
 * @param {ActionParam.PrimitiveType<"string">} pressureId
 * @param {ActionParam.PrimitiveType<"string">} pressureType
 * @param {ActionParam.PrimitiveType<"double">} severityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface detectEcologicalPressure extends ActionDefinition<detectEcologicalPressure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'detectEcologicalPressure';
    description: 'Aggregates species observations into an ecological pressure record with a normalized severity score.';
    displayName: 'Detect Ecological Pressure';
    modifiedEntities: {
      EcologicalPressure: {
        created: true;
        modified: false;
      };
    };
    parameters: detectEcologicalPressure.ParamsDefinition;
    rid: 'ri.action.detect-ecological-pressure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'detect-ecological-pressure';

    signatures: detectEcologicalPressure.Signatures;
  };
  apiName: 'detectEcologicalPressure';
  type: 'action';
  unsanitizedApiName: 'detect-ecological-pressure';
  osdkMetadata: typeof $osdkMetadata;
}

export const detectEcologicalPressure: detectEcologicalPressure = {
  apiName: 'detectEcologicalPressure',
  type: 'action',
  unsanitizedApiName: 'detect-ecological-pressure',
  osdkMetadata: $osdkMetadata,
};

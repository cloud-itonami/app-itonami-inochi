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
    affectedAreaPercent: {
      displayName: 'AffectedAreaPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    biomeId: {
      displayName: 'BiomeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedTimestamp: {
      displayName: 'DetectedTimestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Detects and records an ecological pressure within a biome, assigning severity and escalation status.
   */
  export interface Params {
    readonly affectedAreaPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly biomeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressureId: ActionParam.PrimitiveType<'string'>;

    readonly pressureType: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Detects and records an ecological pressure within a biome, assigning severity and escalation status.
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
 * Detects and records an ecological pressure within a biome, assigning severity and escalation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [affectedAreaPercent]
 * @param {ActionParam.PrimitiveType<"string">} [biomeId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pressureId
 * @param {ActionParam.PrimitiveType<"string">} pressureType
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface detectEcologicalPressure extends ActionDefinition<detectEcologicalPressure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'detectEcologicalPressure';
    description: 'Detects and records an ecological pressure within a biome, assigning severity and escalation status.';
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

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEcosystemBiome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    biomeId: {
      displayName: 'BiomeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    biomeName: {
      displayName: 'BiomeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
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
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    surfaceAreaKm2: {
      displayName: 'SurfaceAreaKm2';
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
   * Registers a new biome or ecosystem region for active ecological pressure monitoring.
   */
  export interface Params {
    readonly biomeId: ActionParam.PrimitiveType<'string'>;

    readonly biomeName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pressureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly surfaceAreaKm2: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new biome or ecosystem region for active ecological pressure monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEcosystemBiome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEcosystemBiome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new biome or ecosystem region for active ecological pressure monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} biomeId
 * @param {ActionParam.PrimitiveType<"string">} biomeName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [pressureId]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"double">} surfaceAreaKm2
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEcosystemBiome extends ActionDefinition<registerEcosystemBiome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEcosystemBiome';
    description: 'Registers a new biome or ecosystem region for active ecological pressure monitoring.';
    displayName: 'Register Ecosystem Biome';
    modifiedEntities: {
      EcosystemBiome: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEcosystemBiome.ParamsDefinition;
    rid: 'ri.action.register-ecosystem-biome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-ecosystem-biome';

    signatures: registerEcosystemBiome.Signatures;
  };
  apiName: 'registerEcosystemBiome';
  type: 'action';
  unsanitizedApiName: 'register-ecosystem-biome';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEcosystemBiome: registerEcosystemBiome = {
  apiName: 'registerEcosystemBiome',
  type: 'action',
  unsanitizedApiName: 'register-ecosystem-biome',
  osdkMetadata: $osdkMetadata,
};

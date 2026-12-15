import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SpeciesObservation } from './SpeciesObservation.js';
import type { EcologicalPressure } from './EcologicalPressure.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EcosystemBiome {
  export type PropertyKeys =
    | 'biomeId'
    | 'biomeName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'pressureId'
    | 'regionCode'
    | 'registeredAt'
    | 'surfaceAreaKm2'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly causingPressure: $SingleLinkAccessor<EcologicalPressure>;
    readonly speciesObservations: SpeciesObservation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BiomeId'
     */
    readonly biomeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BiomeName'
     */
    readonly biomeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureId'
     */
    readonly pressureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceAreaKm2'
     */
    readonly surfaceAreaKm2: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EcosystemBiome, EcosystemBiome.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EcosystemBiome.Props = keyof EcosystemBiome.Props,
  > = $Osdk.Instance<EcosystemBiome, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EcosystemBiome.Props = keyof EcosystemBiome.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EcosystemBiome extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EcosystemBiome';
  primaryKeyApiName: 'biomeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EcosystemBiome.ObjectSet;
    props: EcosystemBiome.Props;
    linksType: EcosystemBiome.Links;
    strictProps: EcosystemBiome.StrictProps;
    requiredProps: 'biomeId';
    apiName: 'EcosystemBiome';
    description: 'A registered biome or ecosystem region tracked by the Inochi organ for ecological pressure monitoring.';
    displayName: 'Ecosystem Biome';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      causingPressure: $ObjectMetadata.Link<EcologicalPressure, false>;
      speciesObservations: $ObjectMetadata.Link<SpeciesObservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'biomeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BiomeId'
       */
      biomeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BiomeName'
       */
      biomeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureId'
       */
      pressureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceAreaKm2'
       */
      surfaceAreaKm2: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EcosystemBiome';
    status: 'ACTIVE';
    titleProperty: 'biomeId';
    type: 'object';
    visibility: undefined;
  };
}

export const EcosystemBiome = {
  type: 'object',
  apiName: 'EcosystemBiome',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'biomeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EcosystemBiome',
  },
} satisfies EcosystemBiome & { internalDoNotUseMetadata: { rid: string } } as EcosystemBiome;

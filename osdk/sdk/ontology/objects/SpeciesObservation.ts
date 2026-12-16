import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EcosystemBiome } from './EcosystemBiome.js';
import type { KotobaDatom } from './KotobaDatom.js';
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

export namespace SpeciesObservation {
  export type PropertyKeys =
    | 'biomeId'
    | 'canonicalTargetId'
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'observationId'
    | 'observationTimestamp'
    | 'ontologyVerificationState'
    | 'populationEstimate'
    | 'repositoryAnchorId'
    | 'speciesName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly biome: $SingleLinkAccessor<EcosystemBiome>;
    readonly datoms: KotobaDatom.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BiomeId'
     */
    readonly biomeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservationTimestamp'
     */
    readonly observationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PopulationEstimate'
     */
    readonly populationEstimate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpeciesName'
     */
    readonly speciesName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SpeciesObservation, SpeciesObservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpeciesObservation.Props = keyof SpeciesObservation.Props,
  > = $Osdk.Instance<SpeciesObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpeciesObservation.Props = keyof SpeciesObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SpeciesObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SpeciesObservation';
  primaryKeyApiName: 'observationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SpeciesObservation.ObjectSet;
    props: SpeciesObservation.Props;
    linksType: SpeciesObservation.Links;
    strictProps: SpeciesObservation.StrictProps;
    requiredProps: 'observationId';
    apiName: 'SpeciesObservation';
    description: 'A bounded observation of a species within an ecosystem, emitted as append-only Kotoba datom data under manifest.edn gates.';
    displayName: 'Species Observation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      biome: $ObjectMetadata.Link<EcosystemBiome, false>;
      datoms: $ObjectMetadata.Link<KotobaDatom, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'observationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BiomeId'
       */
      biomeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationTimestamp'
       */
      observationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PopulationEstimate'
       */
      populationEstimate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpeciesName'
       */
      speciesName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SpeciesObservation';
    status: 'ACTIVE';
    titleProperty: 'observationId';
    type: 'object';
    visibility: undefined;
  };
}

export const SpeciesObservation = {
  type: 'object',
  apiName: 'SpeciesObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'observationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SpeciesObservation',
  },
} satisfies SpeciesObservation & { internalDoNotUseMetadata: { rid: string } } as SpeciesObservation;

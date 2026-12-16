import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EcosystemBiome } from './EcosystemBiome.js';
import type { SystemicPressureSignal } from './SystemicPressureSignal.js';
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

export namespace EcologicalPressure {
  export type PropertyKeys =
    | 'affectedAreaPercent'
    | 'biomeId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'detectedTimestamp'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEscalated'
    | 'ontologyVerificationState'
    | 'pressureId'
    | 'pressureType'
    | 'repositoryAnchorId'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly biome: $SingleLinkAccessor<EcosystemBiome>;
    readonly contributingSignals: SystemicPressureSignal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedAreaPercent'
     */
    readonly affectedAreaPercent: $PropType['double'] | undefined;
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
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedTimestamp'
     */
    readonly detectedTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsEscalated'
     */
    readonly isEscalated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureId'
     */
    readonly pressureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PressureType'
     */
    readonly pressureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EcologicalPressure, EcologicalPressure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EcologicalPressure.Props = keyof EcologicalPressure.Props,
  > = $Osdk.Instance<EcologicalPressure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EcologicalPressure.Props = keyof EcologicalPressure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EcologicalPressure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EcologicalPressure';
  primaryKeyApiName: 'pressureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EcologicalPressure.ObjectSet;
    props: EcologicalPressure.Props;
    linksType: EcologicalPressure.Links;
    strictProps: EcologicalPressure.StrictProps;
    requiredProps: 'pressureId';
    apiName: 'EcologicalPressure';
    description: 'A detected ecological pressure within a biome, representing environmental stressors that may affect species and ecosystem health.';
    displayName: 'Ecological Pressure';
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
      contributingSignals: $ObjectMetadata.Link<SystemicPressureSignal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pressureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedAreaPercent'
       */
      affectedAreaPercent: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedTimestamp'
       */
      detectedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsEscalated'
       */
      isEscalated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureId'
       */
      pressureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureType'
       */
      pressureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.EcologicalPressure';
    status: 'ACTIVE';
    titleProperty: 'pressureId';
    type: 'object';
    visibility: undefined;
  };
}

export const EcologicalPressure = {
  type: 'object',
  apiName: 'EcologicalPressure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pressureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EcologicalPressure',
  },
} satisfies EcologicalPressure & { internalDoNotUseMetadata: { rid: string } } as EcologicalPressure;

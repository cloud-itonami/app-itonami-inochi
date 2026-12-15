import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EcosystemBiome } from './EcosystemBiome.js';
import type { RestorationProposal } from './RestorationProposal.js';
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
    | 'affectedBiomeCount'
    | 'createdAt'
    | 'detectedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRoutedToRestoration'
    | 'pressureId'
    | 'pressureType'
    | 'severityScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedBiomes: EcosystemBiome.ObjectSet;
    readonly restorationProposals: RestorationProposal.ObjectSet;
    readonly systemicSignals: SystemicPressureSignal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedBiomeCount'
     */
    readonly affectedBiomeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsRoutedToRestoration'
     */
    readonly isRoutedToRestoration: $PropType['boolean'] | undefined;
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
     *   display name: 'SeverityScore'
     */
    readonly severityScore: $PropType['double'] | undefined;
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
    description: 'An aggregate ecological pressure signal derived from multiple species observations, routed toward restoration.';
    displayName: 'Ecological Pressure';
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
      affectedBiomes: $ObjectMetadata.Link<EcosystemBiome, true>;
      restorationProposals: $ObjectMetadata.Link<RestorationProposal, true>;
      systemicSignals: $ObjectMetadata.Link<SystemicPressureSignal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pressureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedBiomeCount'
       */
      affectedBiomeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsRoutedToRestoration'
       */
      isRoutedToRestoration: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'SeverityScore'
       */
      severityScore: $PropertyDef<'double', 'nullable', 'single'>;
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

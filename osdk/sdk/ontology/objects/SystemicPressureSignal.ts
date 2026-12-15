import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace SystemicPressureSignal {
  export type PropertyKeys =
    | 'aggregatedScore'
    | 'computedAt'
    | 'contributingPressureCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEscalated'
    | 'pressureId'
    | 'signalCategory'
    | 'signalId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contributingPressure: $SingleLinkAccessor<EcologicalPressure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregatedScore'
     */
    readonly aggregatedScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComputedAt'
     */
    readonly computedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContributingPressureCount'
     */
    readonly contributingPressureCount: $PropType['integer'] | undefined;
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
     *   display name: 'IsEscalated'
     */
    readonly isEscalated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureId'
     */
    readonly pressureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalCategory'
     */
    readonly signalCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignalId'
     */
    readonly signalId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<SystemicPressureSignal, SystemicPressureSignal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SystemicPressureSignal.Props = keyof SystemicPressureSignal.Props,
  > = $Osdk.Instance<SystemicPressureSignal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SystemicPressureSignal.Props = keyof SystemicPressureSignal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SystemicPressureSignal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SystemicPressureSignal';
  primaryKeyApiName: 'signalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SystemicPressureSignal.ObjectSet;
    props: SystemicPressureSignal.Props;
    linksType: SystemicPressureSignal.Links;
    strictProps: SystemicPressureSignal.StrictProps;
    requiredProps: 'signalId';
    apiName: 'SystemicPressureSignal';
    description: 'A systemic pressure signal aggregated across multiple biomes and species, used for organism-level health assessment.';
    displayName: 'Systemic Pressure Signal';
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
      contributingPressure: $ObjectMetadata.Link<EcologicalPressure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'signalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregatedScore'
       */
      aggregatedScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComputedAt'
       */
      computedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContributingPressureCount'
       */
      contributingPressureCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsEscalated'
       */
      isEscalated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureId'
       */
      pressureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalCategory'
       */
      signalCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignalId'
       */
      signalId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.SystemicPressureSignal';
    status: 'ACTIVE';
    titleProperty: 'signalId';
    type: 'object';
    visibility: undefined;
  };
}

export const SystemicPressureSignal = {
  type: 'object',
  apiName: 'SystemicPressureSignal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'signalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SystemicPressureSignal',
  },
} satisfies SystemicPressureSignal & { internalDoNotUseMetadata: { rid: string } } as SystemicPressureSignal;

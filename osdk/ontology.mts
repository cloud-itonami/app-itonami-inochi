import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-inochi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSpeciesObservation = defineObject({
  apiName: "SpeciesObservation",
  displayName: "Species Observation",
  pluralDisplayName: "Species Observations",
  description: "An append-only bounded observation of a species within a biome, emitted as a Kotoba datom.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    speciesName: str(),
    biomeCode: str(),
    populationEstimate: int(),
    observedAt: ts(),
    isVerified: bool(),
    biomeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEcosystemBiome = defineObject({
  apiName: "EcosystemBiome",
  displayName: "Ecosystem Biome",
  pluralDisplayName: "Ecosystem Biomes",
  description: "A registered biome or ecosystem region tracked by the Inochi organ for ecological pressure monitoring.",
  primaryKeyPropertyApiName: "biomeId",
  titlePropertyApiName: "biomeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    biomeId: str(),
    biomeName: str(),
    regionCode: str(),
    surfaceAreaKm2: dbl(),
    registeredAt: ts(),
    isActive: bool(),
    pressureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEcologicalPressure = defineObject({
  apiName: "EcologicalPressure",
  displayName: "Ecological Pressure",
  pluralDisplayName: "Ecological Pressures",
  description: "An aggregate ecological pressure signal derived from multiple species observations, routed toward restoration.",
  primaryKeyPropertyApiName: "pressureId",
  titlePropertyApiName: "pressureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pressureId: str(),
    pressureType: str(),
    severityScore: dbl(),
    affectedBiomeCount: int(),
    detectedAt: ts(),
    isRoutedToRestoration: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRestorationProposal = defineObject({
  apiName: "RestorationProposal",
  displayName: "Restoration Proposal",
  pluralDisplayName: "Restoration Proposals",
  description: "A bounded restoration proposal generated from aggregate ecological pressure findings, subject to Tamaki organism-level authority.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalTitle: str(),
    targetBiomeId: str(),
    estimatedCostYen: dbl(),
    submittedAt: ts(),
    isApproved: bool(),
    pressureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatom = defineObject({
  apiName: "KotobaDatom",
  displayName: "Kotoba Datom",
  pluralDisplayName: "Kotoba Datoms",
  description: "An append-only Kotoba datom record emitted by the Inochi organ mesh for the Tamaki-centered organism.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    datomType: str(),
    sourceActor: str(),
    payloadSizeBytes: int(),
    emittedAt: ts(),
    isImmutable: bool(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemicPressureSignal = defineObject({
  apiName: "SystemicPressureSignal",
  displayName: "Systemic Pressure Signal",
  pluralDisplayName: "Systemic Pressure Signals",
  description: "A systemic pressure signal aggregated across multiple biomes and species, used for organism-level health assessment.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    signalCategory: str(),
    aggregatedScore: dbl(),
    contributingPressureCount: int(),
    computedAt: ts(),
    isEscalated: bool(),
    pressureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBiomeSpeciesObservations = defineLink({
  apiName: "biomeSpeciesObservations",
  one: {
    object: objEcosystemBiome,
    metadata: {
      apiName: "speciesObservations",
      displayName: "speciesObservations",
      pluralDisplayName: "speciesObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpeciesObservation,
    metadata: {
      apiName: "biomeRecord",
      displayName: "biomeRecord",
      pluralDisplayName: "biomeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "biomeId",
});

export const linkPressureBiomeImpact = defineLink({
  apiName: "pressureBiomeImpact",
  one: {
    object: objEcologicalPressure,
    metadata: {
      apiName: "affectedBiomes",
      displayName: "affectedBiomes",
      pluralDisplayName: "affectedBiomes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEcosystemBiome,
    metadata: {
      apiName: "causingPressure",
      displayName: "causingPressure",
      pluralDisplayName: "causingPressure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pressureId",
});

export const linkPressureRestorationProposal = defineLink({
  apiName: "pressureRestorationProposal",
  one: {
    object: objEcologicalPressure,
    metadata: {
      apiName: "restorationProposals",
      displayName: "restorationProposals",
      pluralDisplayName: "restorationProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRestorationProposal,
    metadata: {
      apiName: "sourcePressure",
      displayName: "sourcePressure",
      pluralDisplayName: "sourcePressure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pressureId",
});

export const linkObservationDatomEmission = defineLink({
  apiName: "observationDatomEmission",
  one: {
    object: objSpeciesObservation,
    metadata: {
      apiName: "emittedDatoms",
      displayName: "emittedDatoms",
      pluralDisplayName: "emittedDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatom,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkPressureSystemicSignal = defineLink({
  apiName: "pressureSystemicSignal",
  one: {
    object: objEcologicalPressure,
    metadata: {
      apiName: "systemicSignals",
      displayName: "systemicSignals",
      pluralDisplayName: "systemicSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemicPressureSignal,
    metadata: {
      apiName: "contributingPressure",
      displayName: "contributingPressure",
      pluralDisplayName: "contributingPressure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pressureId",
});

export const actionEmitSpeciesObservation = defineCreateObjectAction({
  objectType: objSpeciesObservation,
  apiName: "emit-species-observation",
  displayName: "Emit Species Observation",
  description: "Creates a new append-only species observation datom within a biome, enforcing bounded observation gates.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    speciesName: reqStr(),
    biomeCode: reqStr(),
    populationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterEcosystemBiome = defineCreateObjectAction({
  objectType: objEcosystemBiome,
  apiName: "register-ecosystem-biome",
  displayName: "Register Ecosystem Biome",
  description: "Registers a new biome or ecosystem region for active ecological pressure monitoring.",
  status: "active",
  parameterConfiguration: {
    biomeId: reqStr(),
    biomeName: reqStr(),
    regionCode: reqStr(),
    surfaceAreaKm2: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectEcologicalPressure = defineCreateObjectAction({
  objectType: objEcologicalPressure,
  apiName: "detect-ecological-pressure",
  displayName: "Detect Ecological Pressure",
  description: "Aggregates species observations into an ecological pressure record with a normalized severity score.",
  status: "active",
  parameterConfiguration: {
    pressureId: reqStr(),
    pressureType: reqStr(),
    severityScore: reqDbl(),
    affectedBiomeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRestorationProposal = defineCreateObjectAction({
  objectType: objRestorationProposal,
  apiName: "submit-restoration-proposal",
  displayName: "Submit Restoration Proposal",
  description: "Generates a bounded restoration proposal from ecological pressure findings for organism-level review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalTitle: reqStr(),
    targetBiomeId: reqStr(),
    estimatedCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeSystemicPressureSignal = defineCreateObjectAction({
  objectType: objSystemicPressureSignal,
  apiName: "compute-systemic-pressure-signal",
  displayName: "Compute Systemic Pressure Signal",
  description: "Aggregates multiple ecological pressures into a systemic signal for organism-level health assessment.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    signalCategory: reqStr(),
    aggregatedScore: reqDbl(),
    contributingPressureCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitKotobaDatom = defineCreateObjectAction({
  objectType: objKotobaDatom,
  apiName: "emit-kotoba-datom",
  displayName: "Emit Kotoba Datom",
  description: "Emits an append-only Kotoba datom to the mesh for the Tamaki-centered organism.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    datomType: reqStr(),
    sourceActor: reqStr(),
    payloadSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEcosystemBiome = defineObject({
  apiName: "EcosystemBiome",
  displayName: "Ecosystem Biome",
  pluralDisplayName: "Ecosystem Biomes",
  description: "A registered biome within the Tamaki-centered organism, representing a bounded ecological zone with defined boundaries and governance status.",
  primaryKeyPropertyApiName: "biomeId",
  titlePropertyApiName: "biomeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    biomeId: str(),
    biomeName: str(),
    regionCode: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    areaHectares: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpeciesObservation = defineObject({
  apiName: "SpeciesObservation",
  displayName: "Species Observation",
  pluralDisplayName: "Species Observations",
  description: "A bounded observation of a species within an ecosystem, emitted as append-only Kotoba datom data under manifest.edn gates.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    speciesName: str(),
    observationTimestamp: ts(),
    populationEstimate: int(),
    confidenceLevel: dbl(),
    isVerified: bool(),
    biomeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEcologicalPressure = defineObject({
  apiName: "EcologicalPressure",
  displayName: "Ecological Pressure",
  pluralDisplayName: "Ecological Pressures",
  description: "A detected ecological pressure within a biome, representing environmental stressors that may affect species and ecosystem health.",
  primaryKeyPropertyApiName: "pressureId",
  titlePropertyApiName: "pressureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pressureId: str(),
    pressureType: str(),
    severityLevel: int(),
    detectedTimestamp: ts(),
    isEscalated: bool(),
    affectedAreaPercent: dbl(),
    biomeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemicPressureSignal = defineObject({
  apiName: "SystemicPressureSignal",
  displayName: "Systemic Pressure Signal",
  pluralDisplayName: "Systemic Pressure Signals",
  description: "An aggregate signal computed from multiple ecological pressures, representing systemic stress patterns across the living-world organism.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    signalStrength: dbl(),
    computationTimestamp: ts(),
    pressureCount: int(),
    isThresholdExceeded: bool(),
    signalCategory: str(),
    pressureId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRestorationProposal = defineObject({
  apiName: "RestorationProposal",
  displayName: "Restoration Proposal",
  pluralDisplayName: "Restoration Proposals",
  description: "A bounded proposal for ecological restoration, routed from aggregate systemic findings toward Tamaki organism-level authority.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposalTitle: str(),
    submittedTimestamp: ts(),
    estimatedCost: dbl(),
    isApproved: bool(),
    reviewStatus: str(),
    signalId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatom = defineObject({
  apiName: "KotobaDatom",
  displayName: "Kotoba Datom",
  pluralDisplayName: "Kotoba Datoms",
  description: "An append-only Kotoba datom record that carries governed observation data into the Kotoba mesh for systemic analysis.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    datomType: str(),
    emissionTimestamp: ts(),
    payloadSizeBytes: int(),
    isAcknowledged: bool(),
    meshTopic: str(),
    observationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBiomeContainsObservation = defineLink({
  apiName: "biomeContainsObservation",
  one: {
    object: objEcosystemBiome,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpeciesObservation,
    metadata: {
      apiName: "biome",
      displayName: "biome",
      pluralDisplayName: "biome",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "biomeId",
});

export const linkBiomeExperiencesPressure = defineLink({
  apiName: "biomeExperiencesPressure",
  one: {
    object: objEcosystemBiome,
    metadata: {
      apiName: "pressures",
      displayName: "pressures",
      pluralDisplayName: "pressures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEcologicalPressure,
    metadata: {
      apiName: "biome",
      displayName: "biome",
      pluralDisplayName: "biome",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "biomeId",
});

export const linkPressureContributesToSignal = defineLink({
  apiName: "pressureContributesToSignal",
  one: {
    object: objEcologicalPressure,
    metadata: {
      apiName: "contributingSignals",
      displayName: "contributingSignals",
      pluralDisplayName: "contributingSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemicPressureSignal,
    metadata: {
      apiName: "pressure",
      displayName: "pressure",
      pluralDisplayName: "pressure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pressureId",
});

export const linkSignalTriggersProposal = defineLink({
  apiName: "signalTriggersProposal",
  one: {
    object: objSystemicPressureSignal,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRestorationProposal,
    metadata: {
      apiName: "signal",
      displayName: "signal",
      pluralDisplayName: "signal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "signalId",
});

export const linkObservationEmitsDatom = defineLink({
  apiName: "observationEmitsDatom",
  one: {
    object: objSpeciesObservation,
    metadata: {
      apiName: "datoms",
      displayName: "datoms",
      pluralDisplayName: "datoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatom,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "inochiLivingWorldToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "inochiLivingWorldGovernedRecords",
      displayName: "inochiLivingWorldGovernedRecords",
      pluralDisplayName: "inochiLivingWorldGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEcosystemBiome,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "inochiLivingWorldToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "inochiLivingWorldDomainItems",
      displayName: "inochiLivingWorldDomainItems",
      pluralDisplayName: "inochiLivingWorldDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEcosystemBiome,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEcosystemBiome = defineCreateObjectAction({
  objectType: objEcosystemBiome,
  apiName: "register-ecosystem-biome",
  displayName: "Register Ecosystem Biome",
  description: "Registers a new biome within the living-world organism with governance validation and area measurement.",
  status: "active",
  parameterConfiguration: {
    biomeId: reqStr(),
    biomeName: reqStr(),
    regionCode: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitSpeciesObservation = defineCreateObjectAction({
  objectType: objSpeciesObservation,
  apiName: "emit-species-observation",
  displayName: "Emit Species Observation",
  description: "Emits a bounded species observation as an append-only Kotoba datom under manifest.edn gates.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    speciesName: reqStr(),
    observationTimestamp: reqTs(),
    populationEstimate: reqInt(),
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
  description: "Detects and records an ecological pressure within a biome, assigning severity and escalation status.",
  status: "active",
  parameterConfiguration: {
    pressureId: reqStr(),
    pressureType: reqStr(),
    severityLevel: reqInt(),
    detectedTimestamp: reqTs(),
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
  description: "Computes an aggregate systemic pressure signal from multiple ecological pressures across biomes.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    signalStrength: reqDbl(),
    computationTimestamp: reqTs(),
    pressureCount: reqInt(),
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
  description: "Submits a bounded restoration proposal routed from systemic pressure findings toward organism-level authority.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposalTitle: reqStr(),
    submittedTimestamp: reqTs(),
    estimatedCost: reqDbl(),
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
  description: "Emits a governed datom to the Kotoba mesh for append-only systemic analysis and routing.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    datomType: reqStr(),
    emissionTimestamp: reqTs(),
    payloadSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

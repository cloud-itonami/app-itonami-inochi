<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-inochi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-inochi-v1`
- **Display Name**: Inochi Living-World Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `inochiLivingWorldToRepositoryAnchor` -> `gov.RepositoryAnchor`, `inochiLivingWorldToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EcosystemBiome` (PK: `biomeId`) — A registered biome within the Tamaki-centered organism, representing a bounded ecological zone with defined boundaries and governance status.
- `SpeciesObservation` (PK: `observationId`) — A bounded observation of a species within an ecosystem, emitted as append-only Kotoba datom data under manifest.edn gates.
- `EcologicalPressure` (PK: `pressureId`) — A detected ecological pressure within a biome, representing environmental stressors that may affect species and ecosystem health.
- `SystemicPressureSignal` (PK: `signalId`) — An aggregate signal computed from multiple ecological pressures, representing systemic stress patterns across the living-world organism.
- `RestorationProposal` (PK: `proposalId`) — A bounded proposal for ecological restoration, routed from aggregate systemic findings toward Tamaki organism-level authority.
- `KotobaDatom` (PK: `datomId`) — An append-only Kotoba datom record that carries governed observation data into the Kotoba mesh for systemic analysis.

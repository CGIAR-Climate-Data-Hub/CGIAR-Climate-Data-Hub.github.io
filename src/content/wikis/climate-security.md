---
title: Climate security data and analytics
description: "Where climate stress, conflict and vulnerability meet: the Climate Security Observatory hotspot grids, risk networks and displacement hazard layers in the Data Hub, and how to use them responsibly."
author:
  - Bia Carneiro
  - Henintsoa Onivola Minoarivelo
group: Concepts
updated: 2026-12-22
---

_Based on existing CGIAR Climate Security publications._

## Introduction

Policymakers increasingly recognise that climate, peace and security are linked,
yet the methods for studying that link have not kept pace (Pacillo et al.,
2024). Earlier research tended to go one of two ways: quantitative studies
searched for direct, long-term causal effects of climate on conflict, usually
with national or regional averages, whereas qualitative studies traced
mechanisms but rarely connected them to data at scale. Neither shows clearly how
climate risk turns into insecurity in a particular place, for particular people.

CGIAR's Integrated Climate Security Framework (ICSF) considers climate change as
a multiplier of existing risks rather than a direct cause of conflict: hazards
can deepen agricultural losses, food and nutrition insecurity, forced migration
and inequality, and these can feed tensions over land, water, pasture and fish,
or grievances against government. Conflict then leaves people more exposed to
the next hazard, so the two reinforce each other in a vicious circle. The
framework focuses on small-scale tensions and conflict rather than full blown
civil or interstate wars. It rejects securitising climate and environmental
determinism, and it recognises that cooperation over shared climate risks can
help build climate-resilient peace.

Measuring this nexus is difficult. The ICSF highlights five challenges: climate
reaches insecurity through multiple pathways; those pathways are
context-specific; the relationships are non-linear, with feedback loops and
tipping points; they involve multiple actors and scales; and they play out over
different geographic and temporal dimensions, with lags between a hazard and the
insecurity that follows. The evidence base is thin. A systematic review behind
the framework found that only 6 of 142 climate security studies used mixed
methods. Data on values and culture is scarce, and communities and governments
are often reluctant to discuss security at all.

The ICSF aims to address these challenges by combining qualitative and
quantitative methods, primary and secondary data, and local knowledge with
expertise from the global to the subnational level. Its aim is to show how,
where and for whom climate is worsening the root causes of insecurity and
conflict, and to guide adaptation policies and investments that do no harm and
help sustain peace. Its quantitative components include network analysis of
climate, socio-economic and conflict variables, spatial analysis of
climate-conflict hotspots and econometric mediation analysis.

The ICSF is embedded in the CGIAR Climate Security Observatory (CSO), a global
decision-support tool that brings this evidence together for climate security
hotspots. The CSO's quantitative layers are now published in the CGIAR Climate
Action Data Hub (the Hub) as open, documented, machine-readable datasets
alongside the Hub's other climate data, so that analysts, programme teams and
developers can reuse and combine them instead of only viewing them on a
dashboard.

This wiki documents the climate security resources in the Hub. It explains what
each dataset is, how it was produced, how the datasets fit together, how to load
and combine them, and where they should not be used. It covers:

- the analytical questions behind the data and the CGIAR Climate Security
  Observatory;
- the climate security records in the catalog: 13 country hotspot grids, a set
  of country risk networks, global climate hazard indices for displacement and a
  table of cross-border displacement;
- the methods used to build them;
- worked use cases with Python code, in the
  [climate security tutorial](/tutorials/climate-security-data/);
- limitations and responsible use;
- sources, licences, contacts and citation.

It is written for analysts, researchers and programme teams who want to use the
data, and for developers and AI tools that build on the Hub. For how the Hub
itself works, see [Data Hub Architecture](/wikis/architecture/); for how
resources are reviewed and maintained, see the
[Governance Policy](/wikis/governance/).

## Climate security in brief

### Three themes and their sub-themes

The Climate Security Observatory organises the variables it analyses into three
themes. The same grouping appears in the Hub records, so it is the vocabulary
you need to read them.

| Theme               | Sub-theme          | What it captures                                                  | Example indicators in the Hub                                                                                                                    |
| ------------------- | ------------------ | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Climate             | –                  | Long-term agro-climatic conditions and stress                     | Precipitation, actual evapotranspiration, climate water deficit, days of water stress, days of waterlogging, heat                                |
| Conflict            | –                  | Intensity and diversity of recorded political violence and unrest | Conflict clusters (Limited, Moderate, High), derived from ACLED events, fatalities, event types and actors                                       |
| Socio-economic risk | Inequality         | Unequal access to services, wealth and education                  | Relative Wealth Index, travel time to health care, female and male years of education, piped water, sanitation, population density and its trend |
|                     | Low productivity   | Limited capacity of land and livelihoods to produce               | Net primary production, agricultural area, livestock diversity                                                                                   |
|                     | Migration          | Population movement                                               | Estimated net migration                                                                                                                          |
|                     | Resources scarcity | Pressure on natural resources                                     | Forest cover loss                                                                                                                                |
|                     | Undernutrition     | Child growth failure                                              | Stunting, wasting and underweight in children under five                                                                                         |

Which indicators fall under which sub-theme varies slightly between countries
and between the hotspot and network records. Always check the record for the
country you are working on.

### The questions the data answers

| Question                                                                                                                   | Analysis                      | Hub records                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Where do climate stress, conflict and vulnerability coincide within a country, and who lives there?                        | Spatial (hotspot) analysis    | [cso-climate-security-hotspots](/catalog/cso-climate-security-hotspots/)                                                                                                  |
| How are climate, conflict and socio-economic factors connected in a country? Which factors are most central?               | Network analysis              | [cso-climate-security-network-analysis](/catalog/cso-climate-security-network-analysis/)                                                                                  |
| Where do forcibly displaced people, or the countries hosting them, face compound climate hazards now and in the near term? | Displacement hazard screening | [cso-climate-hazard-indices-displacement](/catalog/cso-climate-hazard-indices-displacement/) and [cso-cross-border-displacement](/catalog/cso-cross-border-displacement/) |

None of these analyses tests whether climate causes conflict. They describe
co-occurrence and association, which is what targeting and prioritisation need.
Limitations are discussed further in the document.

## The Climate Security Observatory

The [CGIAR Climate Security Observatory](https://cso.cgiar.org/) (CSO) is a
platform built by the climate security team at the Alliance of Bioversity
International and CIAT. It brings together climate, conflict and socio-economic
data and presents country profiles with maps, networks and narratives for
decision-makers. Its methods are documented in the CSO Methods Papers Series
(2023), two of which, on spatial analysis and network analysis, underpin the
records described here.

The Hub publishes the processed layers behind the CSO country profiles as open
datasets with full metadata, so that they can be downloaded, combined with other
Hub data and reused outside the platform. The CSO remains the platform to
visually explore the results, while the Hub is the place to get the data.

## Climate security resources in the Hub

The climate security resources form one series, Climate Security Observatory, in
the catalog. All records follow the CDH metadata standard (schema v0.5.0) and
carry the climate and/or socioeconomic domain.

| Catalog record                                                                               | What it is                                                                                               | Coverage                                                                                        | Format                                     | Licence   |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------ | --------- |
| [cso-climate-security-hotspots](/catalog/cso-climate-security-hotspots/)                     | Grid of conflict-affected cells, each with a conflict cluster, a climate cluster and vulnerability flags | 13 countries; inputs span 1970–2022                                                             | GeoParquet, one file per country           | CC BY 4.0 |
| [cso-climate-security-network-analysis](/catalog/cso-climate-security-network-analysis/)     | Partial correlation networks of climate, conflict and socio-economic variables, one per country          | 11 countries; inputs span 1970–2022                                                             | Parquet (nodes and edges), with CSV copies | CC BY 4.0 |
| [cso-climate-hazard-indices-displacement](/catalog/cso-climate-hazard-indices-displacement/) | Heat, drought, flood and compound hazard indices, normalised 0–1                                         | Global, ~0.7° grid; one baseline period (1981–2010) and one near-term future period (2020–2040) | Cloud Optimized GeoTIFF                    | CC0 1.0   |
| [cso-cross-border-displacement](/catalog/cso-cross-border-displacement/)                     | UNHCR displacement totals by origin and asylum country                                                   | Global, country pairs; 2012–2022                                                                | Parquet, CSV                               | CC BY 4.0 |

### Climate–conflict hotspot grids

The hotspot record holds the processed layers behind the "where" map on each CSO
country profile, one file per country. The country is divided into square cells
of 0.2 × 0.2 degrees, about 22 km a side. The CSO documentation calls these
cells megapixels and gives their size as "~20 km²"; the stored geometry is the
0.2° square. Each cell is assigned to a conflict cluster and a climate cluster
and carries socio-economic vulnerability flags.

Only cells with at least one recorded conflict event are included. The grid
therefore does not cover the whole country, and a missing cell means the cell
was not analysed, not that it is free of risk.

| Country      | File                                                 | Cells | CSO country page                                                 |
| ------------ | ---------------------------------------------------- | ----: | ---------------------------------------------------------------- |
| Burkina Faso | `cso-climate-security-hotspots-burkina-faso.parquet` |   437 | [Burkina Faso](https://cso.cgiar.org/#/Information/Burkina-Faso) |
| Ethiopia     | `cso-climate-security-hotspots-ethiopia.parquet`     |   728 | [Ethiopia](https://cso.cgiar.org/#/Information/Ethiopia)         |
| Guatemala    | `cso-climate-security-hotspots-guatemala.parquet`    |   150 | [Guatemala](https://cso.cgiar.org/#/Information/Guatemala)       |
| Kenya        | `cso-climate-security-hotspots-kenya.parquet`        |   503 | [Kenya](https://cso.cgiar.org/#/Information/Kenya)               |
| Mali         | `cso-climate-security-hotspots-mali.parquet`         |   616 | [Mali](https://cso.cgiar.org/#/Information/Mali)                 |
| Niger        | `cso-climate-security-hotspots-niger.parquet`        |   311 | [Niger](https://cso.cgiar.org/#/Information/Niger)               |
| Nigeria      | `cso-climate-security-hotspots-nigeria.parquet`      | 1,262 | [Nigeria](https://cso.cgiar.org/#/Information/Nigeria)           |
| Philippines  | `cso-climate-security-hotspots-philippines.parquet`  |   705 | [Philippines](https://cso.cgiar.org/#/Information/Philippines)   |
| Senegal      | `cso-climate-security-hotspots-senegal.parquet`      |   121 | [Senegal](https://cso.cgiar.org/#/Information/Senegal)           |
| Sudan        | `cso-climate-security-hotspots-sudan.parquet`        |   737 | [Sudan](https://cso.cgiar.org/#/Information/Sudan)               |
| Uganda       | `cso-climate-security-hotspots-uganda.parquet`       |   393 | [Uganda](https://cso.cgiar.org/#/Information/Uganda)             |
| Zambia       | `cso-climate-security-hotspots-zambia.parquet`       |   148 | [Zambia](https://cso.cgiar.org/#/Information/Zambia)             |
| Zimbabwe     | `cso-climate-security-hotspots-zimbabwe.parquet`     |   227 | [Zimbabwe](https://cso.cgiar.org/#/Information/Zimbabwe)         |

#### What each cell contains

Every country file has the same 45 columns, plus `geometry`. A column a country
did not use is empty (null) throughout its file.

| Group                        | Columns                                                                                                                             | Notes                                                                                                                                                                                                                                                   |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identifiers and location     | `id`, `geometry`, `NAME_1`, `NAME_2`, `NAME_3`                                                                                      | Admin names follow the GADM convention. A cell that overlaps several admin units lists them all, separated by semicolons.                                                                                                                               |
| Conflict cluster             | `conflict_clust_label`, `conflict_clust_short_label`                                                                                | Limited, Moderate or High conflict, from ACLED events 1997–2022.                                                                                                                                                                                        |
| Climate cluster              | `clim_cluster_short_label`, `clim_cluster_text_description`, `clim_cluster_order`                                                   | Labels describe the cluster, for example "High levels of drought stress/Low precipitation". Clusters and labels are specific to each country. `clim_cluster_order` exists only to order legend entries.                                                 |
| Climate variables            | `climvar_*`, for example `climvar_medn_prec`, `climvar_NDWS_median`, `climvar_NWLD_median`, `climvar_medn_aet`, `climvar_medn_cwdf` | Medians or coefficients of variation over 1981–2019/2020, from CHIRPS, TerraClimate and AgERA5.                                                                                                                                                         |
| Vulnerability classification | `ip_all_category`                                                                                                                   | The socio-economic categories flagged in the cell (for example Inequality, Resources scarcity, Undernutrition), semicolon-separated. Null when none applies.                                                                                            |
| Vulnerability flags          | Columns named `<Category>_<indicator>_thr…_perc.<p>.`, for example `Undernutrition_p90_stunting_thr.NA._perc.0.9.`                  | Yes/no: true where the cell lies beyond the stated percentile of the national distribution (above the 90th or below the 10th), false otherwise. A true value is what flags the cell under a category. The indicator values themselves are not included. |

#### What was removed, and why

The files were cleaned for publication without changing any remaining value:
empty strings were set to null and duplicate or intermediate columns dropped.
Two kinds of content were removed on purpose:

- **ACLED event counts** (events, fatalities, and counts of event types,
  sub-event types and actors) were removed due to ACLED data licensing
  restrictions. Only the conflict clusters derived from them are published.
  Users who need event-level data should obtain it from ACLED under their terms.
- **Socio-economic indicator values**, including the IHME local burden of
  disease values and the Meta Relative Wealth Index, were removed for licence
  reasons. Only the yes/no vulnerability flags derived from them remain.

### Climate–conflict–socio-economic networks

The network record contains one network per country for 11 countries: Ethiopia,
Guatemala, Kenya, Mali, Nigeria, Philippines, Senegal, Sudan, Uganda, Zambia and
Zimbabwe. Each network shows which climate, conflict and socio-economic
variables remain directly associated after controlling for all the others.

The record has two tables, as Parquet and CSV, linked by `iso3` and the variable
code:

| Table            | One row per               | Key columns                                                                                                                                                                                                       |
| ---------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| nodes (392 rows) | Variable and country      | `iso3`, `country`, `variable_code`, `variable_original`, `description`, `category` (Climate, Conflict, Inequality, Low productivity, Migration, Resources scarcity, Undernutrition), `n_edges`, `weighted_degree` |
| edges            | Non-zero edge and country | `iso3`, `country`, `variable_1`, `variable_2`, `partial_correlation` (−1 to 1)                                                                                                                                    |

`weighted_degree` is the sum of the absolute partial correlations of a node's
edges. It is the node size in the CSO network figures and the simplest measure
of how central a variable is in a country's system. Edges are undirected: the
order of `variable_1` and `variable_2` means nothing. Edges with a partial
correlation of zero were removed by the estimation and are not listed.

The socio-economic variable codes share their sources and stems with the hotspot
flags, but the climate variables are different summaries (for example `P90_PREC`
in the network, `climvar_medn_prec` in the hotspots). The country code was
removed from the wealth indices; the original name is kept in
`variable_original`. The `description` column in the nodes table explains each
code and how it was summarised over time.

### Global climate hazard indices for displacement risk

Four indices on a global grid of about 0.7 degrees (roughly 78 km at the
equator), each normalised to 0–1, where higher means more hazardous:

- `heat_index`
- `drought_index`
- `flood_index`
- `compound_index`: the co-occurring effect of heat, drought and flood (called
  "composite" in the source files).

Each index is available for a 1981–2010 baseline and a near-term future period,
2020–2040, based on CMIP6. That gives eight single-band Cloud Optimized
GeoTIFFs, named `climate-hazard-indices-displacement-{variable}-{period}.tif`,
with period `1981_2010` or `2020_2040`.

CGIAR Climate Security built these indices to be combined with UNHCR
displacement figures into a displacement-specific compound climate risk index,
which informed UNHCR's "No Escape" reports (2024, 2025). They are a coarse
screening layer for that purpose, not a general-purpose hazard product. For
national or local hazard assessment, use the Hub's finer-resolution datasets,
such as [africa-spei-drought](/catalog/africa-spei-drought/) or
[jrc-glofas](/catalog/jrc-glofas/).

### Cross-border displacement

A table of UNHCR figures for every pair of origin and asylum country (7,518
rows), summed over 2012–2022, from the UNHCR Refugee Data Finder. Columns are
`origin` and `asylum` (UNHCR country names, not codes) and seven population
groups: `refugees`, `asylum_seekers`, `idps_of_concern_to_unhcr`,
`other_people_in_need_of_international_protection`, `stateless_persons`,
`host_community` and `others_of_concern`.

The totals are person-years, not people. UNHCR reports end-of-year stocks;
adding eleven years of them counts a person displaced for five years five times.
For numbers of people in a given year, use the yearly figures from the UNHCR
Refugee Data Finder.

Rows where origin and asylum are the same country hold internally displaced
people, host communities and other in-country populations. Unknown, Stateless
and Tibetan appear as origins.

### How the records fit together

**Network → hotspots.** The network analysis identifies the socio-economic
variables most strongly connected to climate and conflict in each country. The
spatial analysis then uses the most relevant of these to flag vulnerable cells.
Read a country's network first to understand why its hotspot grid flags the
categories it does.

**Hotspots ↔ other Hub data.** The hotspot grid is a standard polygon layer, so
any gridded Hub dataset (drought indices, crop data, soils) can be summarised
over its cells.

**Hazard indices + displacement.** The two displacement records are designed as
a pair. The hazard rasters give exposure; the displacement table gives where
displaced people come from and where they are hosted. The compound risk index
built from them is not itself published in the Hub.

## Methods

### Spatial (hotspot) analysis

The spatial analysis answers the WHERE and WHO questions in the CSO. Its
objective is to map the climate–conflict nexus and identify where specific
combinations of conflict, climate conditions and socio-economic vulnerability
occur together. It runs in four stages:

1. **Climate clusters.** A pattern-based spatial clustering approach (Nowosad, 2021)
   groups the megapixel grid using agro-climatic indices as input.
2. **Conflict clusters.** ACLED events within each megapixel are clustered in
   space and time with unsupervised machine learning: hierarchical clustering
   combined with principal component analysis. Cells fall into three clusters:
   high, moderate and limited conflict.
3. **Co-occurrence.** Climate and conflict clusters are overlaid to map where
   different conflict intensities and climate conditions coincide. Cluster
   labels come from the climate or conflict gradient identified by the PCA.
4. **Vulnerability profiles.** For the most relevant socio-economic variables
   identified by the network analysis, the extreme tails of each national
   distribution are flagged: the 10th or 90th percentile, depending on the
   variable (for example, the bottom 10% for piped water access as a sign of
   inequality, the top 10% for stunting and wasting as signs of undernutrition).
   Flags are then aggregated by socio-economic category.

Because thresholds are national percentiles, a flag means a cell is extreme
relative to the rest of its country, not by any absolute or international
standard.

### Network analysis

The network analysis answers the question: WHAT is the underlying structure of
the climate, conflict and socio-economic system in a country? It uses
regularised partial correlation networks (Epskamp and Fried, 2018), a type of
pairwise Markov random field.

1. Variables are aggregated to grid cells for each country, and
   multicollinearity among them is addressed.
2. Pairwise correlations are computed: Spearman rank correlations for continuous
   variables, polychoric correlations for categorical ones, and polyserial or
   biserial correlations between variables of different types.
3. The correlation matrix is used to estimate the inverse covariance matrix,
   whose elements give the partial correlations: the association between two
   variables after controlling for all the others.
4. The graphical lasso (Friedman et al., 2008) penalises the number of non-zero
   partial correlations, so weak and likely spurious edges are set to zero and
   the network stays sparse.
5. The final network is chosen by the extended Bayesian information criterion,
   EBIC (Chen and Chen, 2008). Models were built in R with the qgraph package
   (Epskamp et al., 2012).

In the figures available in the CSO, edge width is the strength of the partial
correlation and node size is the weighted degree.

### Displacement hazard indices

The heat, drought and flood indices and their compound index were computed by
CGIAR Climate Security and published on Harvard Dataverse
([doi:10.7910/DVN/9EZFYV](https://doi.org/10.7910/DVN/9EZFYV)). The displacement
table was aggregated from the UNHCR Refugee Data Finder and published on
Dataverse ([doi:10.7910/DVN/XO8AOS](https://doi.org/10.7910/DVN/XO8AOS)). Hazard
definitions are as follows:

- **Heat:** number of days per year on which the Heat Index (apparent
  temperature, combining air temperature and relative humidity; NOAA/US National
  Weather Service) reaches or exceeds 41 °C, the threshold for dangerous to
  potentially lethal heat stress. Ensemble mean across models.
- **Drought:** 12-month Standardized Precipitation Evapotranspiration Index
  (SPEI-12) ending in December, based on the climatic water balance
  (precipitation minus potential evapotranspiration estimated with the FAO
  Penman–Monteith equation) fitted to a log-logistic distribution. Models are
  combined with a performance-weighted mean, with Gaussian weights based on the
  root-mean-square difference between each model and observed SPEI-12 (SPEIbase
  v2.9) over the baseline period.
- **Flood (pluvial):** Simple Daily Intensity Index (SDII), the mean daily
  rainfall on wet days (≥1 mm) over the year. Ensemble mean across models.
- **Compound index:** measures the combined intensity of three climate hazards
  that are particularly relevant to forcibly displaced people and their host
  communities: heat stress, drought and rainfall-driven flooding. The index
  reflects both the severity of each individual hazard and the additional
  pressure that arises when two or more hazards occur in the same place in the
  same year.

All hazard indices are computed for every year, then averaged over two periods:
a baseline period (1981–2010) and a near-term future period (2020–2040) under
the SSP5-8.5 (high emissions). All baseline and future hazard indices are
rescaled to the 0–1 range together using min–max normalization, so that values
are comparable.

### Processing in the Hub

No analytical value was changed when the data entered the Hub. Hotspot grids
were exported from the CSO platform and cleaned for publication as described
above. Network matrices delivered per country were reshaped into one node table
and one edge table. The Dataverse files were converted to cloud-native formats
(Cloud Optimized GeoTIFF, Parquet) with the `climate_displacement.py` recipe in
the cdh-data-pipeline repository. Each record's processing section lists the
steps and sources.

## Using the data

### Access

| Record                    | Where to get it                                                                              |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| Hotspot grids             | [cso-climate-security-hotspots](/catalog/cso-climate-security-hotspots/)                     |
| Network analysis          | [cso-climate-security-network-analysis](/catalog/cso-climate-security-network-analysis/)     |
| Hazard indices            | [cso-climate-hazard-indices-displacement](/catalog/cso-climate-hazard-indices-displacement/) |
| Cross-border displacement | [cso-cross-border-displacement](/catalog/cso-cross-border-displacement/)                     |

The examples in the
[climate security tutorial](/tutorials/climate-security-data/) use Python with
pandas, geopandas, rasterio and rasterstats.

## Limitations and responsible use

These datasets describe violence, vulnerability and displaced people. Misreading
them can stigmatise places and groups, misdirect resources or, at worst, expose
people to harm. Each record's note and not-recommended-for fields list known
issues; the main ones are gathered here.

### What the data can and cannot tell you

- **Association, not causation.** Partial correlations and spatial co-occurrence
  show where and how factors go together. They do not show that climate causes
  conflict, or the reverse. Do not report an edge or a hotspot as a causal
  effect.
- **Absent is not safe.** Hotspot grids include only cells with recorded
  conflict events. Areas outside the grid were not assessed. ACLED coverage also
  depends on reporting, which is thinner in some remote areas.
- **Comparisons stay within a country.** Climate clusters, conflict clusters,
  vulnerability thresholds and networks are all estimated country by country. A
  "High conflict" cell in Senegal is not comparable to one in Nigeria, and a
  stunting flag means the cell is in its own country's top 10%.
- **These are snapshots.** Conflict clusters use ACLED events to 2022; climate
  indicators cover 1981–2020; socio-economic layers each have their own
  reference years, some from the 1990s and 2000s. The data supports planning and
  targeting, not current situational awareness or early warning.
- **Displacement totals are person-years.** See
  [Cross-border displacement](#cross-border-displacement).
- **Hazard indices are relative and coarse.** They are normalised scores, not
  physical quantities such as days of heat or flood depth, and one cell spans
  about 78 km.

### Known data issues

- The migration indicator behind the hotspot flags (SEDAC net migration,
  1970–1999) contains extreme values in the CSO inputs, and the CSO
  documentation does not say which decade it refers to.
- In the hazard indices, the drought layers have 185 more valid cells than the
  others, and cells are not perfectly square (0.703125° by 0.701669°).

### Using the data responsibly

- **Do no harm.** Do not try to reconstruct ACLED event counts or locations from
  the published clusters, or to link the grids to data that identifies
  communities or groups. Event counts were removed according to ACLED's
  licensing terms.
- **Mind the framing.** Labelling an area or a group as "conflict-prone" can
  shape how governments, donors and armed actors treat it. Present hotspots as
  places where risks coincide and support is needed.
- **Bring in local knowledge.** Use the data to ask better questions of local
  partners, communities and context analyses, not to replace them.
- **Keep climate action conflict-sensitive.** Hotspot and network results can
  show where adaptation investments may ease or aggravate tensions over
  resources. Use them as inputs to conflict-sensitivity analysis.
- **Respect source terms.** Credit ACLED, IHME, Meta and UNHCR as their terms
  require (see below), and get event-level or yearly data from the original
  providers.

## Sources and licences

### Licences and required attribution

| Record                    | Licence                 | Attribution to include                                                                                                                                                                                                                                                                                 |
| ------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hotspot grids             | CC BY 4.0               | "Contains data derived from ACLED (Armed Conflict Location & Event Data), accessed on 2 April 2021 and 9 May 2023. www.acleddata.com." Vulnerability flags derived from IHME data (Source: Institute for Health Metrics and Evaluation) and Meta's Relative Wealth Index. Cite the CSO hotspot record. |
| Network analysis          | CC BY 4.0               | "Contains statistics derived from ACLED, www.acleddata.com", accessed 2 April 2021 and 9 May 2023. Also derived from IHME data (Source: Institute for Health Metrics and Evaluation) and Meta's Relative Wealth Index. Cite Craparo, Basel and Minoarivelo (2023).                                     |
| Hazard indices            | CC0 1.0                 | None required; please cite the Dataverse dataset.                                                                                                                                                                                                                                                      |
| Cross-border displacement | CC BY 4.0 (UNHCR terms) | "UNHCR Refugee Population Statistics Database", with a link to the UNHCR terms of use for datasets whenever the data is shared.                                                                                                                                                                        |

### Upstream data sources

These sources fed the CSO analysis. Apart from the climate variables, conflict
clusters and UNHCR figures, their values are not in the Hub files; only clusters
and yes/no flags derived from them are.

| Source                                                 | Used for                                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| ACLED                                                  | Conflict events (1997–2022) behind the conflict clusters and network conflict variables |
| CHIRPS Daily v2.0                                      | Precipitation; water stress and waterlogging days                                       |
| TerraClimate                                           | Actual evapotranspiration, climate water deficit                                        |
| AgERA5                                                 | Agro-meteorological indicators for water stress and waterlogging                        |
| IHME local burden of disease grids                     | Education, child growth failure, piped water, sanitation                                |
| Relative Wealth Index                                  | Relative and absolute wealth                                                            |
| GPW v4.11                                              | Population density and its trend                                                        |
| Malaria Atlas Project accessibility to healthcare 2019 | Travel time to health facilities                                                        |
| SEDAC net migration grids                              | Net migration                                                                           |
| Hansen Global Forest Change v1.8                       | Forest cover loss                                                                       |
| MODIS MOD17A3HGF                                       | Net primary production                                                                  |
| UNHCR Refugee Data Finder                              | Displacement figures                                                                    |

## Glossary

| Term                               | Meaning                                                                                                         |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| ACLED                              | Armed Conflict Location & Event Data, a dataset of reported political violence and protest events.              |
| Climate–conflict nexus             | The set of pathways through which climate change interacts with conflict and insecurity.                        |
| Climate cluster / conflict cluster | Groups of grid cells with similar climate conditions or similar conflict patterns, defined within each country. |
| Compound hazard                    | Several hazards (here heat, drought and flood) occurring in the same place.                                     |
| EBIC                               | Extended Bayesian information criterion, used to choose the best network among candidates.                      |
| Graphical lasso                    | An estimation method that sets weak partial correlations to zero, giving a sparse network.                      |
| Megapixel                          | The CSO's name for a hotspot grid cell (0.2° square).                                                           |
| Partial correlation                | The correlation between two variables after removing the influence of all other variables in the model.         |
| Person-years                       | One person counted once for each year they are recorded; the unit of the displacement totals.                   |
| Weighted degree                    | The sum of the absolute edge weights of a node; a measure of how central a variable is in a network.            |

## Contacts

- Climate Security Observatory and network analysis: Grazia Pacillo, Alliance of
  Bioversity International and CIAT (g.pacillo@cgiar.org).
- Displacement records: Onivola Minoarivelo, Alliance of Bioversity
  International and CIAT (H.O.Minoarivelo@cgiar.org).
- Hub processing: Brayden Youngberg, Alliance of Bioversity International and
  CIAT (b.youngberg@cgiar.org).

To report a problem with a record, use the Hub's Report an issue link.

## References

- Achicanoy Estrella, H. A., Mendez Alzate, A. C., Ramirez-Villegas, J. and
  Kenduiywo, B. K. (2023). Spatial Analysis. Climate Security Observatory
  Methods Papers Series. CGIAR.
- Chen, J. and Chen, Z. (2008). Extended Bayesian information criteria for model
  selection with large model spaces. _Biometrika_, 95(3), 759–771.
  https://doi.org/10.1093/biomet/asn034
- CGIAR, focus Climate Security (2024). Cross-border displacement. Harvard
  Dataverse. https://doi.org/10.7910/DVN/XO8AOS
- CGIAR, focus Climate Security (2024). Global climate hazard indices: heat,
  drought, flood and compound. Harvard Dataverse.
  https://doi.org/10.7910/DVN/9EZFYV
- Craparo, A. C. W., Basel, A. M. and Minoarivelo, H. O. (2023). Network
  Analysis. Climate Security Observatory Methods Papers Series 07/2023. CGIAR.
  https://hdl.handle.net/10568/131306
- Epskamp, S., Cramer, A. O. J., Waldorp, L. J., Schmittmann, V. D. and
  Borsboom, D. (2012). qgraph: Network visualizations of relationships in
  psychometric data. _Journal of Statistical Software_, 48(4), 1–18.
- Epskamp, S. and Fried, E. I. (2018). A tutorial on regularized partial
  correlation networks. _Psychological Methods_, 23(4), 617–634.
  https://doi.org/10.1037/met0000167
- Friedman, J., Hastie, T. and Tibshirani, R. (2008). Sparse inverse covariance
  estimation with the graphical lasso. _Biostatistics_, 9(3), 432–441.
  https://doi.org/10.1093/biostatistics/kxm045
- Nowosad, J. (2021). Motif: an open-source R tool for pattern-based spatial
  analysis. _Landscape Ecology_, 36(1), 29–43.
- Pacillo, G., Medina, L., Liebig, T., Carneiro, B., Schapendonk, F., Craparo,
  A., et al. (2024). Measuring the climate security nexus: The Integrated
  Climate Security Framework. _PLOS Climate_, 3(10), e0000280.
  https://doi.org/10.1371/journal.pclm.0000280
- UNHCR (2024). No Escape: On the frontlines of climate change, conflict and
  forced displacement.
- UNHCR (2025). No Escape II: The way forward.

## How to cite

CGIAR Climate Security; Carneiro, Bia; Minoarivelo, Henintsoa Onivola (2026).
Climate security data and analytics. CGIAR Climate Action Data Hub.
https://cgiar-climate-data-hub.github.io/wikis/climate-security/

```bibtex
@misc{cdh_climate_security_wiki_2026,
  title        = {Climate security data and analytics},
  author       = {{CGIAR Climate Security} and Carneiro, Bia and Minoarivelo, Henintsoa Onivola},
  year         = {2026},
  howpublished = {CGIAR Climate Action Data Hub},
  url          = {https://cgiar-climate-data-hub.github.io/wikis/climate-security/}
}
```

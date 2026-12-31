# VistaTellis enterprise research

[Compare source data with prepared CSV editions](https://anujsoni2007-debug.github.io/vistatellis-research/compare.html) · Estimate preparation costs locally, review sample coverage and subscribe to one of seven market feeds.

## Market research highlights

VistaTellis calculations for the December 2026 release. The links include the observation period, method, source and limitations. The figures cover different populations and periods.

- **[United States](https://vistatellis.com/market-briefs/us-federal-contract-end-dates?utm_source=github&utm_medium=referral&utm_campaign=market_repo_us)** · 32.4% of sampled awards have a recorded 2027 end date
- **[United Kingdom](https://vistatellis.com/market-briefs/uk-single-bid-awards?utm_source=github&utm_medium=referral&utm_campaign=market_repo_gb)** · 59.2% of rows with a positive bid count recorded one bid
- **[Australia](https://vistatellis.com/market-briefs/australia-goods-and-services?utm_source=github&utm_medium=referral&utm_campaign=market_repo_au)** · 74.28% of reported contract value went to services in 2024–25
- **[Canada](https://vistatellis.com/market-briefs/canada-procurement-amendments?utm_source=github&utm_medium=referral&utm_campaign=market_repo_ca)** · 2.4% net adjustment relative to original value in 2025
- **[Deutschland](https://vistatellis.com/market-briefs/deutschland-staatsausgaben?utm_source=github&utm_medium=referral&utm_campaign=market_repo_de)** · 49,4 % des deutschen BIP entfielen 2024 auf Staatsausgaben
- **[Singapore](https://vistatellis.com/market-briefs/singapore-import-dependence?utm_source=github&utm_medium=referral&utm_campaign=market_repo_sg)** · 38.2% of reported 2024 imports came from three origins
- **[United Arab Emirates](https://vistatellis.com/market-briefs/uae-trade-balance?utm_source=github&utm_medium=referral&utm_campaign=market_repo_ae)** · US$28.38bn goods trade deficit with China in 2024

## Test a supplier award rule

[Run the procurement lab](https://anujsoni2007-debug.github.io/vistatellis-research/procurement/) · [Download the eight synthetic cases](docs/procurement/cases.csv)

A unit-price rule disagrees with the specified decision in six of eight deliberately chosen tests. Try a quantity of 24 in the freight example and both quotes cost the same. At 25 units the preferred supplier changes. This is a regression test, with no claim about error rates in production.

Run `python3 benchmark.py` from the repository root to check the fixture labels and CSV. There are no dependencies or network calls. Prices and fees use integer hundredths of a currency unit. The example assumes one order, one supplier, no taxes and no partial deliveries. The browser tool also offers seven regional reading lists. No commercial records are included.

## Research API

Explore [manufacturer availability and product imports](https://vistatellis.com/network) with free aggregate data. The [report index](https://vistatellis.com/api/v1/research) contains permanent report links and source editions. The underlying commercial files are excluded.

[Live widget documentation](https://anujsoni2007-debug.github.io/vistatellis-research/) · [Seven Postman requests](https://www.postman.com/sales-vistatellis-166367/vistatellis-public-data-api/collection/8plkga5/vistatellis-supplier-research-trade-and-widgets)

## Compare smartphone imports

Run `python3 research.py 851713` to retrieve the available market reports from VistaTellis and print import value in USD, origin concentration and source links. Use 850760 for lithium-ion batteries or 847130 for portable computers. Python 3 requires no additional packages.

## Connect procurement tools

Use [this CSV](https://vistatellis.com/api/v1/research?id=aus-851713&format=csv) in a spreadsheet or Power Query. Load to a staging table, preserving report URLs, source licence and edition. Use report and year for trade data or report and family for component profiles. Reconcile units and missing identifiers before joining to purchase orders. Never use the sample as an approved substitution list.

[OpenAPI](https://vistatellis.com/openapi.json) · [Supplier widget](https://vistatellis.com/embed?tool=suppliers) · [Budget calculator](https://vistatellis.com/embed?tool=budget) · [Research feeds](https://vistatellis.com/discover/alerts) · [Commercial enquiries](https://vistatellis.com/quote)

The generated research brief compares sampled markets using CEPII BACI. HHI sums squared country shares in percentage points. Values approach 10,000 when one origin dominates. This is a country exposure measure. Report years are historical and coverage varies by product. Source licences and links accompany each report.

## Market briefs

[Smartphones](smartphones.md) · [Lithium-ion batteries](batteries.md) · [Portable computers](computers.md)

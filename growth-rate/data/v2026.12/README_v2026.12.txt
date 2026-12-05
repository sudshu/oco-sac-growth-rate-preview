GRESO WHOLE-ATMOSPHERE (COLUMN) CO2 GROWTH RATE USING SATELLITE DATA -- RELEASE v2026.12
========================================================================================
OCO Science Applications and Partnerships Center (OCO-SAC), Caltech
Creator: Sudhanshu Pandey (Caltech; Jet Propulsion Laboratory, Caltech).
Built: 2026-12-05T01:19:41Z   Data end: OCO-2 2026-11-29, GOSAT 2026-11-10

HOW TO CITE
  Pandey, S., O'Dell, C. W., Frankenberg, C., Payne, V. H., & Wennberg, P. O.
    (2026). GRESO Portal: whole-atmosphere CO2 growth rates from satellite
    observations, data release v2026.12. OCO Science Applications and
    Partnerships Center, Caltech. https://doi.org/10.82941/ocosac.greso.co2
  This release on CaltechDATA:
    https://doi.org/10.82941/ocosac.greso.co2.data.v2026.12
  Method: Pandey, S., Miller, J. B., Basu, S., Liu, J., Weir, B., Byrne, B.,
    Chevallier, F., Bowman, K. W., Liu, Z., Deng, F., O'Dell, C. W., &
    Chatterjee, A. (2024). Toward low-latency estimation of atmospheric CO2
    growth rates using satellite observations: Evaluating sampling errors of
    satellite and in situ observing approaches. AGU Advances, 5, e2023AV001145.
    https://doi.org/10.1029/2023AV001145
  Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) for the
    GRESO values; third-party values keep their own terms (see SOURCES).

WHAT THE DATA ARE
  GRESO measures atmospheric CO2 growth using satellite column CO2. Annual
    satellite values use GOSAT before 2015 and the mean of OCO-2 and GOSAT
    thereafter. The annual CSV gives both uncertainties and the formula for
    their combined uncertainty. NOAA provides the surface comparison.

METHOD IN BRIEF
  Correct each OCO-2 sounding for the pull of the retrieval's prior
    (first-guess) CO2 profile, assuming the departure from the prior lies in the
    troposphere (pressures above 100 hPa). GOSAT uses unadjusted retrievals.
    Take 5x5-degree medians over 16 days, average along rows, then area-weight
    between 50S and 50N. Date bins at their effective time. Keep partial final
    bins with at least four observed days. Fit a four-term cubic and four
    harmonics before 2026. Remove the harmonics throughout, fill gaps and
    average seven bins. The first and last three global bins retain their own
    values. Scale each month-start rise by 365.25/days before averaging. Global
    rates average three months with single-month endpoints. Bands average five,
    with two single months at each end. Annual growth runs January 1 to January
    1. Error bars are from v2026.11.
  For OCO-2, subtract xco2_prior_correction from the cube's xco2 to recover the
    original cell medians. One ppm of atmospheric CO2 is 2.124 PgC. One PgC is
    3.664 GtCO2.

STATUS AND FLAGS
  A window takes its youngest month's status and the union of its flags. Ages
    0-2 months are early, 3-4 provisional and 5 or more final. Annual values
    become final after February.
  preliminary_fp_data marks June-October global and May-October band rates.
    trend_interpolated_data_gap marks a window that includes a gap month. GOSAT
    bands include interpolated January 2015 and January 2026 values.

FILES
  greso_monthly_v2026.12.csv         monthly growth rate, 2015-01 to 2026-10
  greso_annual_v2026.12.csv          annual growth rate with 1-sigma uncertainty
  greso_zonal_monthly_v2026.12.csv   growth rate in 10-degree latitude bands
  greso_xco2_16day_v2026.12.csv      16-day global-mean OCO-2 XCO2 and its trend
  greso_budget_annual_v2026.12.csv   OCO-2 PgC/yr, emissions, airborne fraction
  greso_cube_oco2_v2026.12.nc        OCO-2 XCO2 per 5x5-degree cell and 16 days
  greso_cube_gosat_v2026.12.nc       the same for GOSAT
  greso_growth_from_cube.py          computes the global growth rates from a cube
  greso_budget_monthly_v2026.12.csv  monthly net land flux and carbon budget
  greso_v2026.12.json                the web page's data in one file
  METHOD_CHANGES_v2026.12.pdf  what changed since v2026.11, and how much
  CHANGELOG.txt and greso_v2026.12.zip (all files in one ZIP).
  Run python greso_growth_from_cube.py greso_cube_oco2_v2026.12.nc
    with Python 3.9+, numpy and netCDF4 or h5py for global bins, trends and growth.
  CSV files start with '#' lines describing their columns; missing values are
    empty.

ANNUAL GROWTH RATE (ppm/yr, 1-sigma)
  year   satellites      OCO-2           GOSAT           status
  2010   2.38 +/- 0.09                   2.38 +/- 0.09   final
  2011   1.77 +/- 0.11                   1.77 +/- 0.11   final
  2012   2.47 +/- 0.10                   2.47 +/- 0.10   final
  2013   2.39 +/- 0.10                   2.39 +/- 0.10   final
  2014   2.15 +/- 0.10                   2.15 +/- 0.10   final
  2015   2.90 +/- 0.16   3.03 +/- 0.08   2.77 +/- 0.12   final
  2016   2.70 +/- 0.09   2.69 +/- 0.08   2.72 +/- 0.08   final
  2017   2.10 +/- 0.11   2.02 +/- 0.09   2.18 +/- 0.08   final
  2018   2.46 +/- 0.10   2.48 +/- 0.11   2.44 +/- 0.10   final
  2019   2.75 +/- 0.10   2.74 +/- 0.10   2.76 +/- 0.09   final
  2020   2.32 +/- 0.10   2.30 +/- 0.11   2.33 +/- 0.08   final
  2021   2.29 +/- 0.09   2.28 +/- 0.10   2.29 +/- 0.09   final
  2022   1.90 +/- 0.08   1.90 +/- 0.07   1.89 +/- 0.09   final
  2023   3.13 +/- 0.08   3.13 +/- 0.07   3.13 +/- 0.08   final
  2024   3.44 +/- 0.12   3.52 +/- 0.08   3.36 +/- 0.09   final
  2025   1.95 +/- 0.10   1.92 +/- 0.08   1.98 +/- 0.10   final

SOURCES
  OCO-2: OCO-2 Lite 10-s XCO2 from NASA GES DISC, v11.2r
    (doi:10.5067/70K2B2W8MNGY) through 2023 and v11.3r
    (doi:10.5067/C4OENLFCYVSA) from 2024; for 1 Oct-29 Nov 2026 preliminary
    forward-processing data from the OCO-2 team (NASA OCO-2 v11.3 forward
    processing).
  GOSAT: ACOS GOSAT v11 Lite from NASA GES DISC (doi:10.5067/UAY6VJYTS8OD).
  NOAA: global marine boundary layer CO2, co2_gr_gl.txt and co2_mm_gl.txt (files
    created 2026-11-19), https://gml.noaa.gov/ccgg/trends/global.html; Lan, X.,
    Tans, P. and Thoning, K.W., Trends in globally-averaged CO2 determined from
    NOAA GML measurements, doi:10.15138/9N0H-ZH07.
  Friedlingstein et al. (2026), Global Carbon Budget 2025, Earth Syst. Sci. Data
    18, 3211-3288, doi:10.5194/essd-18-3211-2026; data doi:10.18160/GCP-2025 (CC
    BY 4.0). Carbon Monitor fossil estimates scaled by 1.020 extend through
    September 2026. October carries September forward. The signed ocean flux
    uses GCB 2025.
  Net land flux equals atmospheric growth minus net fossil emissions minus
    signed ocean flux. Net fossil emissions equal gross fossil emissions minus
    cement carbonation. Ocean uptake is negative. Positive land flux is a
    release and includes land-use change. Airborne shares divide growth by net
    fossil emissions. October uses September's fossil estimate.
  ENSO index in the JSON: NOAA CPC Oceanic Nino Index,
    https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt

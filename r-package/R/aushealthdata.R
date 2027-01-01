# aushealthdata — Australian Health Insurance, Private Hospital & 2027 MBS Open Data (CC BY 3.0 AU)

aus_health_datasets <- function() {
  rows <- rbind(
    c("au-47-health-funds-2026", "au-47-health-funds-2026.csv", "All 47 Australian Health Fund Brands — PHIO Payouts, Complaints & 2026 Rate Rises"),
    c("au-white-label-health-funds-2026", "au-white-label-health-funds-2026.csv", "All 17 Australian White-Label Health Insurance Brands Unmasked"),
    c("au-cheapest-mls-hospital-by-state", "au-cheapest-mls-hospital-by-state.csv", "Cheapest MLS-Exempt Australian Hospital Cover by State (2026–27 ATO Tier 1)"),
    c("au-private-hospital-agreements", "au-private-hospital-agreements.csv", "272 Declared Australian Private Hospitals — 47-Fund Agreements & Dec 2026 Healthscope Transitions"),
    c("au-mbs-surgical-gap-2027", "au-mbs-surgical-gap-2027.csv", "1 January 2027 5-Digit Surgical MBS Fees, Mandatory Hospital Tiers & Insurer Gap Schedules"),
    c("au-active-health-insurance-deals", "au-active-health-insurance-deals.csv", "Live Australian Health Insurance Sign-Up Deals, Points & Wait Waivers"),
    c("au-ambulance-cover-by-state-2026", "au-ambulance-cover-by-state-2026.csv", "2026–27 Australian Ambulance Fees & State Subscriptions (All 8 States)"),
    c("au-oshc-ovhc-visa-rates-2026", "au-oshc-ovhc-visa-rates-2026.csv", "2026 Australian OSHC (5 Approved Providers) & OVHC (7 Providers) Visa Health Cover Rates"),
    c("au-medicare-mbs-2027-summary", "au-medicare-mbs-2027-summary.csv", "2026–27 Australian Medicare MBS Rebates, 2027 Safety Nets & All 137 Urgent Care Clinics")
  )
  data.frame(
    id = rows[, 1],
    csv_file = rows[, 2],
    title = rows[, 3],
    stringsAsFactors = FALSE
  )
}

load_aus_health_dataset <- function(id = "au-47-health-funds-2026", live = FALSE) {
  cat_df <- aus_health_datasets()
  idx <- match(id, cat_df$id)
  if (is.na(idx)) {
    stop(sprintf("Unknown dataset id '%s'. Call aus_health_datasets() for valid IDs.", id))
  }
  csv_name <- cat_df$csv_file[idx]
  if (isTRUE(live)) {
    url <- paste0("https://healthcovercompare.com.au/open-data/", csv_name)
    return(read.csv(url, stringsAsFactors = FALSE, check.names = FALSE))
  }
  local_path <- system.file("extdata", csv_name, package = "aushealthdata")
  if (!nzchar(local_path) || !file.exists(local_path)) {
    url <- paste0("https://healthcovercompare.com.au/open-data/", csv_name)
    return(read.csv(url, stringsAsFactors = FALSE, check.names = FALSE))
  }
  read.csv(local_path, stringsAsFactors = FALSE, check.names = FALSE)
}

calc_ato_mls_2026_27 <- function(income_aud, family = FALSE, dependent_children = 0L) {
  extra_kids <- max(0L, as.integer(dependent_children) - 1L)
  mult <- if (isTRUE(family)) 2 else 1
  add_cap <- if (isTRUE(family)) extra_kids * 1500 else 0
  t0 <- 105000 * mult + add_cap
  t1 <- 123000 * mult + add_cap
  t2 <- 164000 * mult + add_cap
  inc <- as.numeric(income_aud)
  rate <- ifelse(inc <= t0, 0, ifelse(inc <= t1, 0.01, ifelse(inc <= t2, 0.0125, 0.015)))
  tier <- ifelse(inc <= t0, "Base", ifelse(inc <= t1, "Tier 1", ifelse(inc <= t2, "Tier 2", "Tier 3")))
  data.frame(
    mls_income_aud = inc,
    ato_tier = tier,
    mls_rate = rate,
    annual_mls_tax_aud = round(inc * rate, 2),
    stringsAsFactors = FALSE
  )
}

calc_phi_rebate_2026_27 <- function(income_aud, age = 35L, family = FALSE, dependent_children = 0L, post_apr_2027 = FALSE, pensioner = FALSE) {
  mls <- calc_ato_mls_2026_27(income_aud, family = family, dependent_children = dependent_children)
  eff_age <- if (isTRUE(post_apr_2027) && !isTRUE(pensioner)) 35L else as.integer(age)
  pct <- numeric(length(mls$ato_tier))
  for (i in seq_along(mls$ato_tier)) {
    tr <- mls$ato_tier[i]
    a <- if (length(eff_age) > 1L) eff_age[i] else eff_age
    if (tr == "Tier 3") {
      pct[i] <- 0
    } else if (tr == "Base") {
      pct[i] <- if (a >= 70L) 32.158 else if (a >= 65L) 28.139 else 24.118
    } else if (tr == "Tier 1") {
      pct[i] <- if (a >= 70L) 24.118 else if (a >= 65L) 20.098 else 16.079
    } else {
      pct[i] <- if (a >= 70L) 16.079 else if (a >= 65L) 12.058 else 8.038
    }
  }
  pct
}

calc_lhc_loading <- function(join_age) {
  a <- as.integer(join_age)
  pmin(70, pmax(0, (a - 30L) * 2))
}

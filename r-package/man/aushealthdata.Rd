\name{aushealthdata}
\alias{aushealthdata}
\alias{aus_health_datasets}
\alias{load_aus_health_dataset}
\alias{calc_ato_mls_2026_27}
\alias{calc_phi_rebate_2026_27}
\alias{calc_lhc_loading}
\title{Australian Health Insurance, Private Hospitals and 2027 Surgical MBS Datasets}
\description{
Access all 9 daily CC BY 3.0 AU Australian private health insurance, 272 Commonwealth-declared private hospital,
and 1 January 2027 5-digit surgical MBS datasets from HealthCoverCompare Australia, plus deterministic 2026-27
ATO Medicare Levy Surcharge (MLS), Private Health Insurance Rebate, and Lifetime Health Cover (LHC) functions.
}
\usage{
aus_health_datasets()
load_aus_health_dataset(id = "au-47-health-funds-2026", live = FALSE)
calc_ato_mls_2026_27(income_aud, family = FALSE, dependent_children = 0L)
calc_phi_rebate_2026_27(
  income_aud,
  age = 35L,
  family = FALSE,
  dependent_children = 0L,
  post_apr_2027 = FALSE,
  pensioner = FALSE
)
calc_lhc_loading(join_age)
}
\arguments{
  \item{id}{Character dataset identifier returned by \code{aus_health_datasets()}.}
  \item{live}{Logical; if \code{TRUE}, fetches the latest daily CSV over HTTPS from healthcovercompare.com.au.}
  \item{income_aud}{Numeric Australian Income for MLS Purposes in AUD.}
  \item{age}{Integer age of oldest covered adult.}
  \item{family}{Logical; \code{TRUE} for couple, family, or single-parent scale.}
  \item{dependent_children}{Integer count of dependent children.}
  \item{post_apr_2027}{Logical; applies the 1 April 2027 over-65 rebate tier rules.}
  \item{pensioner}{Logical; \code{TRUE} if receiving an eligible Age or DVA Service/Veteran Pension.}
  \item{join_age}{Integer age when taking out complying Australian Hospital cover.}
}
\value{
\code{aus_health_datasets()} and \code{load_aus_health_dataset()} return a \code{data.frame}.
\code{calc_ato_mls_2026_27()} returns a \code{data.frame} of MLS tier, rate, and annual tax.
\code{calc_phi_rebate_2026_27()} and \code{calc_lhc_loading()} return numeric percentages.
}
\source{
\url{https://healthcovercompare.com.au/open-data/}
}
\examples{
catalog <- aus_health_datasets()
funds <- load_aus_health_dataset("au-47-health-funds-2026")
mls <- calc_ato_mls_2026_27(120000)
rebate <- calc_phi_rebate_2026_27(95000, age = 68L)
lhc <- calc_lhc_loading(38L)
}

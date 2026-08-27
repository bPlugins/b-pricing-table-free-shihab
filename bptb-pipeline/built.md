# Built blocks ledger

Pro blocks completed by the `/bptb-pipeline` workflow. The orchestrator appends a
row after each run reaches human verification. The Researcher reads this to avoid
re-proposing an existing block.

> **Scope change 2026-06-13:** the pipeline now builds **industry-themed re-skins
> of `bptb/pricing-table`** (SaaS, hosting, gym, salon, …), NOT new element types.
> The four blocks below were built under the earlier open-ended interpretation and
> are *element types*, not industry variants — they stay in the codebase but are
> not the model for future runs. Don't re-propose any slug listed here.

## Industry pricing-table variants (current scope)

| Date | Block name | Industry | Slug | Run folder |
|------|-----------|----------|------|------------|
| 2026-06-13 | SaaS Pricing | SaaS / software subscriptions | `saas-pricing` | `bptb-pipeline/runs/saas-pricing/` |
| 2026-06-13 | Web Hosting Pricing | Web hosting / domains | `hosting-pricing` | `bptb-pipeline/runs/hosting-pricing/` |
| 2026-06-13 | Gym & Fitness Membership | Gyms, fitness studios, personal trainers | `gym-pricing` | `bptb-pipeline/runs/gym-pricing/` |
| 2026-06-13 | Online Course Pricing | Online courses, e-learning, coaching | `course-pricing` | `bptb-pipeline/runs/course-pricing/` |
| 2026-06-13 | Agency / Service Retainer Pricing | Digital agencies, marketing, freelancers | `agency-pricing` | `bptb-pipeline/runs/agency-pricing/` |
| 2026-06-13 | Salon & Spa Pricing | Salons, spas, beauty studios | `salon-pricing` | `bptb-pipeline/runs/salon-pricing/` |
| 2026-06-13 | Yoga & Wellness Pricing | Yoga, pilates, meditation, wellness | `wellness-pricing` | `bptb-pipeline/runs/wellness-pricing/` |
| 2026-06-13 | Restaurant & Catering Pricing | Restaurants, caterers, event food | `restaurant-pricing` | `bptb-pipeline/runs/restaurant-pricing/` |
| 2026-06-14 | Photography Packages Pricing | Photographers, videographers, studios | `photography-pricing` | `bptb-pipeline/runs/photography-pricing/` |
| 2026-06-14 | Coworking Space Pricing | Coworking, office space, studios | `coworking-pricing` | `bptb-pipeline/runs/coworking-pricing/` |

## Legacy element-type blocks (pre-2026-06-13, out of scope going forward)

| Date | Block name | Slug | Run folder |
|------|-----------|------|------------|
| 2026-06-12 | Pricing Comparison Table | `pricing-comparison` | `bptb-pipeline/runs/pricing-comparison/` |
| 2026-06-12 | Price List / Menu | `price-list` | `bptb-pipeline/runs/price-list/` |
| 2026-06-12 | Usage-Based Pricing Slider | `pricing-slider` | `bptb-pipeline/runs/pricing-slider/` |
| 2026-06-12 | Coupon / Deal Box | `coupon-box` | `bptb-pipeline/runs/coupon-box/` |

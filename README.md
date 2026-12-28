# Access Audit Lite

> A free phone-based accessibility self-audit for buildings, ramps and workplaces against India's Harmonised Guidelines and NBC, with slope measurement and a to-do report.

Part of the **[Open-Source Arena](https://github.com/tarun-km/opensource-arena)**: free, open-source tools that help disabled people live independently. Read [why this exists](ABOUT.md).

Status: **MVP on the `mvp-v1` branch**, not yet tested with users. See [the MVP](#the-mvp).

## At a glance

| Metric | Value |
|---|---|
| Problems solved | 5 |
| Highest priority | 100/125 |
| Average severity / reach / feasibility | 3.6 / 4.2 / 4.8 (out of 5) |
| How well existing tools cover it | 1.4/5 on average (lower = bigger gap) |
| People it serves | Wheelchair user |
| India-specific problems | 2 of 5 |
| Estimated effort for v1 | M (1-3 months) |
| Problems backed by published sources | 3 of 5 (5 citations) |

## The MVP

Walk through a building with a tape measure and a phone. The app says what is OK, what to fix first, and what size it must be.

| | | |
|---|---|---|
| ![Home screen on a phone: "Can everyone get in?" with a drawing of a shop and a ramp](docs/screenshots/home-phone.png) | ![Places to check in a demo shop, with 8 things to fix](docs/screenshots/places-phone.png) | ![Ramp check: 1:5.2 needs fixing, with the ramp and the needed ramp drawn to scale](docs/screenshots/ramp-phone.png) |
| ![Repair list, starting with the slope of the ramp](docs/screenshots/repairs-phone.png) | ![Which measured gaps a 70 cm wheelchair fits through](docs/screenshots/chair-phone.png) | ![The ramp check in Hindi](docs/screenshots/ramp-hindi-phone.png) |

More screens: [home on a computer](docs/screenshots/home.png), [report](docs/screenshots/report.png), [request letter](docs/screenshots/letter.png), [settings](docs/screenshots/settings-phone.png).
How we got here: [problem](docs/mvp/01-problem.md), [what already exists](docs/mvp/02-landscape.md), [solution](docs/mvp/03-solution.md).

### Run the MVP

You need Python 3 to run it, and Node.js 20.10 or newer for the tests. There is nothing to install.

```powershell
git clone -b mvp-v1 https://github.com/tarun-km/access-audit.git
cd access-audit
python -m http.server 8080 --bind 127.0.0.1
```

Open <http://127.0.0.1:8080>. Two invented example buildings are already there. Do not open `index.html` as a file; browsers block it.

```powershell
npm test                 # rules, text and data
npm run check:browser    # real use in headless Chrome, and new screenshots
```

To try the tilt tool and offline use on a phone, the page must come from an `https://` address.

### What works, what is mock, what is missing

**Works:** checks for 9 kinds of place against section numbers; ramp limits that change with height, and the ramp length you need;
repair list with "done" marks; wheelchair fit; photos and notes; report to print or save as PDF; share as text; workplace request letter;
backup file; mm, cm and inches; three text sizes; offline; English and Hindi.

**Mock or draft:**

- The two example buildings are invented.
- Hindi is a **DRAFT** that no Hindi speaker has reviewed. The letter and repair advice are **DRAFT** too, not checked by a lawyer or an access auditor.
- How serious a problem is, and how big the job is, are our own judgement. So is the 5 cm of hand room in the wheelchair check.

**Not built yet:** the 2021 numbers, camera measuring, publishing to Access Map, prices, more languages, stairs and signs, and checks for blind and deaf visitors.

**Not tested:** with disabled people, shop owners or access auditors; on a real phone (the tilt sensor was only simulated); with a real screen reader.

> **About the numbers.** They come from the Harmonised Guidelines of **February 2016**, which we read in full text. A **2021 edition has replaced it**, and we
> could not open an official copy, so the numbers may be out of date. National Building Code references are section headings only.
> This is a self-check, not a certified audit.

## Who it is for

A small shop owner, school administrator or HR manager in India, or a local DPO volunteer, who wants to know what to fix without paying for a consultant.

## The one job it must do flawlessly

Walk through a building once, measure ramps, doors and toilets with the phone, and get a ranked list of fixes with clause references and a shareable PDF.

## Version 1

- Checklist by area (entrance, ramp, door, corridor, toilet, lift) with pass/fail from measured values
- Phone inclinometer and AR/ruler for ramp gradient and door width
- Ranked fix list with cost bands and Harmonised Guidelines 2021 / NBC 2016 clause references
- PDF report and optional publish to Access Map
- Offline, Hindi/English

**Deliberately not in v1:**

- Certification
- Paid consultant marketplace
- Structural design tools

## Usability bar (non-negotiable)

- Offline
- Plain language, no accessibility jargon
- Works on old Android
- Report usable as evidence in complaints

## How we will know it works

Success is measured with real users, not demos:

- 10 of 10 pilot users complete a 3-room audit in under 30 minutes
- Auditor review: at least 90% of flagged items match a professional audit in 5 sites
- 100 audits submitted in 6 months

## Why people will use it

Professional audits cost money, and this is free and instant. **Correction (December 2026):** an earlier version said nothing free exists for India. APD's Yes To Access app lets citizens rate and map places. We have not yet confirmed whether it also gives owners a measured repair list; see [what already exists](docs/mvp/02-landscape.md).

## What exists today, and the gap

| Problem | Best existing solution | Covers it | What is still missing |
|---|---|---:|---|
| MOB-069 Auditing buildings for accessibility compliance | Paid audits (e.g. Samarthyam, consultants); none open | 1/5 | No open standard tool. |
| MOB-029 Workplace physical access barriers | Paid consultants; Rick Hansen Accessibility Certification (paid, Canada) | 1/5 | No free self-audit. |
| MOB-072 Ramps that are too steep or unsafe | Phone inclinometer apps; paid audits | 2/5 | No score-and-verify flow. |
| MOB-078 Small businesses cannot afford accessibility audits | Paid audits | 1/5 | No free option for small businesses. |
| MOB-079 Checking doorway and clearance dimensions on-site | Phone measure apps; venues rarely list measurements | 2/5 | No measure-and-compare flow against a chair's size. |

We only build where a real gap remains. If you know a free, working solution we missed, please open an issue: we would rather point people to it than duplicate it.

## Problems this project solves

Each row is also an open issue you can pick up.

| ID | Problem | Group | Severity | Reach | Feasibility | Priority | Existing solution covers it | Verdict |
|---|---|---|---:|---:|---:|---:|---:|---|
| [MOB-069](docs/problems/MOB-069.md) | Auditing buildings for accessibility compliance | Wheelchair user | 4/5 | 5/5 | 5/5 | **100**/125 | 1/5 | Build |
| [MOB-029](docs/problems/MOB-029.md) | Workplace physical access barriers | Wheelchair user | 4/5 | 4/5 | 5/5 | **80**/125 | 1/5 | Build |
| [MOB-072](docs/problems/MOB-072.md) | Ramps that are too steep or unsafe | Wheelchair user | 4/5 | 4/5 | 5/5 | **80**/125 | 2/5 | Build |
| [MOB-078](docs/problems/MOB-078.md) | Small businesses cannot afford accessibility audits | Wheelchair user | 3/5 | 4/5 | 5/5 | **60**/125 | 1/5 | Build |
| [MOB-079](docs/problems/MOB-079.md) | Checking doorway and clearance dimensions on-site | Wheelchair user | 3/5 | 4/5 | 4/5 | **48**/125 | 2/5 | Build |

Scores are 1 to 5 and are researcher judgements, not measurements. Priority = severity x reach x feasibility (max 125).

## How it reaches people

NGOs, chambers of commerce, college NSS units, architecture schools, Play Store/F-Droid.

## Technical direction

PWA/Flutter, device sensors (inclination), checklist as versioned JSON from open guidelines, pdf generation.

**Builds on or contributes to:**

- Wheelmap data model
- OpenStreetMap

## Risks

Phone sensor accuracy; liability if used as formal compliance proof, so it must be framed as screening.

## Validate with

Accessibility auditors (e.g. Samarthyam), small business owners, architecture students.

## Citations

1. <https://pib.gov.in/PressReleasePage.aspx?PRID=2079826>
2. <https://www.impriindia.com/insights/policy-update/accessible-india-campaign-sugamya-bharat-abhiyan-2015-an-analysis-of-progress-and-challenges/>
3. <https://cag.gov.in/uploads/download_audit_report/2024/Chapter-3---Accessibility-0669f9a41705250.38244080.pdf>
4. <https://www.npr.org/transcripts/nx-s1-5564041>
5. <https://www.aota.org/publications/ot-practice/ot-practice-issues/2026/accessible-in-name-only-barriers-to-usable-hotel-accommodations-for-wheelchair-users>

Market context for assistive technology (prices, market sizes, WHO access figures) is in the hub: [market-context.md](https://github.com/tarun-km/opensource-arena/blob/main/research/market-context.md).

## Contributing

Everyone is welcome: fork this repo, create your own branch, and send a pull request. I am open to changes to anything here, including the scope and the design, as long as it serves the people this is for. If you live with the disability this project serves, your feedback matters most. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## Disclaimer

This project is at the research and design stage. The problem statements were researched with AI-assisted web research; unsourced entries and verdicts about existing tools are researcher judgement and may be wrong. It is not a medical device or an emergency service, and nothing here should be relied on for health or safety until it has been tested with real users and qualified professionals. Product names mentioned belong to their owners. Full disclaimer: [ABOUT.md](ABOUT.md#disclaimer-these-projects-belong-to-everyone).

## Licence

[MIT](LICENSE). Free for everyone, forever.

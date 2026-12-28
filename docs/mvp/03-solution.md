# Step 3: The solution

One sentence: **walk the building once with a tape and a phone, and leave with an ordered repair list that says what size it must be.**

## Best ideas borrowed

- Journey order: get in, move around, use the service, use the toilet (ADA checklist)
- A possible solution next to every failed question (ADA checklist)
- Photos as evidence, and a printable report (Kykloud, Yes To Access)
- Very few words and one clear verdict (Wheelmap)
- The phone as a measuring tool (Apple Measure)

## What we add

We did not find these described on the pages we read:

1. **Limits that move with the ramp.** Allowed slope and width depend on total height; most checklists apply 1:12 to everything.
2. **The size to build, not only "fail".** "Your 450 mm step needs a ramp at least 5.4 m long."
3. **Honest phone readings.** A tilt reading too close to the limit says "measure again with a tape", not pass or fail.
4. **My chair, this door.** Fit check for one real wheelchair, separate from the standard.
5. **Adjustment request letter** for an employee, built from the measured problems.
6. **Hindi and offline**, no account, nothing leaves the phone.

## Ranked features

**Must have (built in this MVP)**

| Feature | Problem |
|---|---|
| Several audits; shop, school, workplace or other; add any number of ramps, doors, rooms | MOB-069, 078 |
| Guided check, one place at a time, with how to measure, in mm, cm or inches | MOB-069 |
| Ramp check from height and length, or phone tilt; limit from height; required length | MOB-072 |
| Phone tilt tool with set-to-zero and averaging | MOB-072 |
| Door, corridor, counter, toilet, lift, parking and desk checks against numbered sections | MOB-069, 029 |
| Wheelchair profile and door fit | MOB-079 |
| Repair list: by harm, then journey order, then effort; mark as done | MOB-078 |
| Photos and notes kept on the phone | MOB-069 |
| Report to print or save as PDF; share as text; backup file in and out | MOB-069 |
| Adjustment request letter (draft wording) | MOB-029 |
| English and Hindi, three text sizes, offline, demo data | all |

**Next:** numbers checked against the 2021 edition and NBC by an auditor; Hindi reviewed; Tamil, Kannada, Marathi, Bengali;
read-aloud; stairs, signs, and checks for blind and deaf visitors; publish to Access Map in A11yJSON.

**Later:** camera measuring; auditor review and sign-off; local price ranges; before and after comparison.

**Not planned:** certificates, a paid consultant market, structural design.

## Choices worth challenging

- **No score.** A shop with one 200 mm step can "pass 90%" and still shut everyone out. We show counts, never a percentage.
- **Harm and effort levels are our judgement**, not from any standard. They live in `js/checks.js`.
- **A ramp steeper than 1:8, or a gap under 75 cm, counts as "shuts people out"**, also our judgement.
- **Fit margin** (50 mm for hands) is a rule of thumb, not a standard.

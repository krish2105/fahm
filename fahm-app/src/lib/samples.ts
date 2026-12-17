import type { Situation } from "./types.ts";

export interface Sample { id: string; name: string; blurb: string; situation: Situation; text: string; planted: string[]; alarming: string[]; /** planted problems the tool is known to miss; shown openly in the demo */ knownMiss?: string[] }

/** Fictional contracts written for this project. Not copied from any real lease. */
export const SAMPLES: Sample[] = [
  {
    id: "studio", name: "Studio flat, one-year lease", blurb: "A first lease from an owner. Looks standard until the additional terms.",
    situation: { space: "flat", lessor: "owner", permit: "unsure" },
    planted: ["R1", "R5", "R8", "R11", "R17", "R26", "R14"], alarming: ["R20", "R27", "R28", "R19"],
    text: `TENANCY CONTRACT (FICTIONAL SAMPLE)
Landlord: Sample Owner One
Tenant: Sample Tenant One
Emirates ID: 784-0000-0000000-0
Phone: +971 50 000 0000

1. The property is a furnished studio in Jumeirah Village Circle, used for residential purposes only.
2. The contract period is one year, from 1 February 2027 to 31 January 2028.
3. The annual rent is AED 60,000. Rent is paid in four post-dated cheques of AED 16,500 each.
4. The security deposit is AED 3,000.
5. The tenant has inspected the unit and accepts its current condition.
6. The tenant pays electricity, water and cooling charges.
7. The tenant shall not sublet the property without the landlord's written consent.
8. The tenant shall follow the building rules.
9. Disputes shall be referred to the Rental Disputes Centre.

ADDITIONAL TERMS
10. The tenant shall vacate the property on the expiry date and the landlord may decline renewal without any reason.
11. The security deposit is non-refundable.
12. A renewal fee of AED 1,000 is payable to the agent each year.
13. The landlord may increase the rent at any time during the term with one month's notice.
14. The tenant is responsible for all maintenance and repairs, including AC and plumbing.
15. If the tenant leaves early, a penalty of two months' rent applies.
16. The English version of this contract shall prevail.`,
  },
  {
    id: "room", name: "Room in a shared flat", blurb: "A room offered by the person who already rents the whole flat.",
    situation: { space: "room", lessor: "tenant", permit: "unsure" },
    planted: ["R30", "R30b", "R4", "R24", "R25"], alarming: ["R28", "R19"],
    text: `ROOM AGREEMENT (FICTIONAL SAMPLE)
Main tenant: Sample Tenant Two
Occupant: Sample Occupant Two
Phone: +971 55 000 0000

1. The occupant rents one room in a two-bedroom apartment in Al Barsha 1. Kitchen and bathroom are shared with five other residents.
2. The monthly rent is AED 2,200, paid three months in advance.
3. The deposit is AED 1,000.
4. The occupant accepts the room in its current condition.
5. Prepaid rent is non-refundable if the occupant leaves.
6. Electricity, water and internet are not included and are shared equally between residents.
7. The main tenant may change the locks and remove the occupant's belongings if rent is five days late.
8. No Ejari will be provided for this room.
9. Verbal promises made before signing are not binding.
10. The occupant shall not sublet the room.`,
  },
  {
    id: "reworded", name: "One-bedroom, unusual wording", blurb: "The same kinds of risk in softer words. Fixed keyword rules find none of these five. The trained model does.",
    situation: { space: "flat", lessor: "company", permit: "unsure" },
    planted: ["R5", "R2", "R17", "R14", "R8"], alarming: ["R20"],
    text: `RESIDENTIAL LEASE (FICTIONAL SAMPLE)
Company representative: Sample Agent Three
Tenant: Sample Tenant Three

1. The home is a one-bedroom apartment in Dubai Silicon Oasis with one parking space.
2. The lease runs for twelve months from 15 January 2027.
3. The annual rent is AED 72,000, settled by six cheques dated ahead.
4. The guarantee sum of AED 3,600 stays with the lessor after departure.
5. Transfer of the title to a new owner brings this agreement to an end.
6. The owner carries no cost for maintenance, upkeep or breakdowns of any kind.
7. Quitting the lease in month eight costs two months' rent as a fine.
8. A processing fee is due to the broker whenever the contract is renewed.
9. The company will complete Ejari within one week of signing.
10. Quiet hours are from 10 pm to 7 am.`,
  },
  {
    id: "fair", name: "Fair contract", blurb: "Some lines look alarming but are normal. A good tool should stay calm here.",
    situation: { space: "flat", lessor: "owner", permit: "unsure" },
    planted: [], alarming: ["R20", "R27", "R28", "R18"],
    text: `TENANCY CONTRACT (FICTIONAL SAMPLE)
Landlord: Sample Owner Four
Tenant: Sample Tenant Four

1. The property is an unfurnished one-bedroom flat in Al Nahda, used for residential purposes only.
2. The contract period is one year, from 1 March 2027 to 29 February 2028.
3. The annual rent is AED 66,000. Rent is paid in six post-dated cheques.
4. The security deposit is AED 3,300. The deposit will be refunded within 14 days of move-out, less agreed repair costs with receipts.
5. The tenant pays minor repairs up to AED 400. The landlord shall maintain the air conditioning, plumbing and structure.
6. The tenant pays electricity, water and cooling charges.
7. The tenant shall not sublet the property without the landlord's written consent.
8. The tenant may leave early with 60 days' written notice and no penalty.
9. Any rent increase follows the official rental index with 90 days' notice.
10. The landlord shall register this contract with Ejari within seven days.
11. If Arabic and English differ, the Arabic text prevails.
12. Disputes shall be referred to the Rental Disputes Centre.`,
  },
];

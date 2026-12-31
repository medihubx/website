/**
 * Product catalog categories, in display order. Slugs are used in the page
 * address (/products/{slug}) and in src/data/catalog/products.json.
 *
 * Each category needs an icon at public/images/categories/{slug}.svg.
 *
 * Names group products for trade buyers. They are not claims about what a
 * product treats, so keep descriptions free of health claims.
 */
export interface CatalogCategory {
  slug: string;
  name: string;
  description: string;
}

export const catalogCategories: CatalogCategory[] = [
  { slug: "cardiac", name: "Cardiac & blood pressure", description: "Statins, antihypertensives, antiplatelets and anticoagulants." },
  { slug: "diabetes", name: "Diabetes care", description: "Metformin, glimepiride, gliptin and gliflozin ranges." },
  { slug: "psychiatry", name: "Psychiatry", description: "Antipsychotic, antidepressant and related ranges." },
  { slug: "neurology", name: "Neurology", description: "Antiepileptic, neuropathic, migraine and vertigo ranges." },
  { slug: "antibiotics-antiinfectives", name: "Antibiotics & anti-infectives", description: "Oral antibiotics, antifungals, antivirals and antiparasitics." },
  { slug: "pain-bone", name: "Pain, bone & joint", description: "Analgesics, muscle relaxants, oral steroids and joint-care ranges." },
  { slug: "stomach-liver", name: "Stomach & liver", description: "Acid control, antiemetic, laxative, enzyme and liver ranges." },
  { slug: "respiratory-allergy", name: "Respiratory & allergy", description: "Cough and cold, antiallergic, nasal and nebuliser ranges." },
  { slug: "injections", name: "Injections & critical care", description: "Vials, ampoules, prefilled syringes and infusions." },
  { slug: "eye-ear", name: "Eye & ear care", description: "Ophthalmic drops, ointments and ear drops." },
  { slug: "skin-personal-care", name: "Skin, hair & personal care", description: "Creams, gels, lotions, soaps, shampoos and powders." },
  { slug: "vitamins-supplements", name: "Vitamins & supplements", description: "Vitamins, minerals, iron, calcium, protein and gummies." },
  { slug: "kidney-urology", name: "Kidney & urology", description: "Urology, diuretic and renal-care ranges." },
  { slug: "hormones-gynae", name: "Hormones & gynaecology", description: "Thyroid, hormone and gynaecology ranges." },
  { slug: "cancer-immunology", name: "Oncology & immunology", description: "Oral oncology, antirheumatic and immunosuppressant ranges." },
  { slug: "paediatric", name: "Paediatric drops & syrups", description: "Children's oral drops, syrups and suspensions." },
  { slug: "ayurvedic-herbal", name: "Ayurvedic & herbal", description: "Herbal capsules, tablets, syrups, powders and oils." },
  { slug: "hygiene-devices", name: "Hygiene & devices", description: "Sanitisers, disinfectants, oral care and test kits." },
  { slug: "animal-health", name: "Animal health", description: "Veterinary products." },
];

export function getCatalogCategory(slug: string): CatalogCategory | undefined {
  return catalogCategories.find((c) => c.slug === slug);
}

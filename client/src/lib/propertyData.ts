export interface PropertyData {
  phone: string;
  /** Key into the SharePoint BUILDING_FOLDER_IDS map */
  folderName: string;
  /** Optional suffix shown below property name in the badge */
  suffix: string;
  region: string;
}

export const PROPERTIES: Record<string, PropertyData> = {
  // ── Region 1 · FL · MS ──
  "Boca Ciega":                  { phone: "(727) 865-1649 Ext. 216", folderName: "Boca Ciega",               suffix: "Apartments", region: "Region 1 · FL · MS" },
  "Jefferson Arms":               { phone: "(850) 997-2743 Ext. 236", folderName: "Jefferson Arms",           suffix: "",           region: "Region 1 · FL · MS" },
  "Opa Locka (135th Street)":     { phone: "(305) 681-0711 Ext. 221", folderName: "135th Street Apts",        suffix: "",           region: "Region 1 · FL · MS" },
  "Macedonia Garden":             { phone: "(850) 785-9912 Ext. 222", folderName: "Macedonia Garden",         suffix: "",           region: "Region 1 · FL · MS" },
  "Coral Village":                { phone: "(239) 573-9001 Ext. 251", folderName: "Coral Village",            suffix: "",           region: "Region 1 · FL · MS" },
  "Holiday Apartments":           { phone: "(601) 653-4061 Ext. 235", folderName: "Holiday Apartments",       suffix: "Apartments", region: "Region 1 · FL · MS" },
  "Cumberland Apartments":        { phone: "(601) 281-8700 Ext. 219", folderName: "Cumberland Apartments",    suffix: "Apartments", region: "Region 1 · FL · MS" },
  "Walnut Hill":                  { phone: "(601) 445-5765 Ext. 267", folderName: "Walnut Hill",              suffix: "Apartments", region: "Region 1 · FL · MS" },

  // ── Region 2 · OH · TX · CA · MO ──
  "River Pointe":                 { phone: "(614) 274-4670 Ext. 224", folderName: "River Pointe",             suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "Breckenridge Village":         { phone: "(972) 878-2270 Ext. 238", folderName: "Breckenridge Village",     suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "Lexington Arms":               { phone: "(972) 935-0250 Ext. 239", folderName: "Lexington Arms",           suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "Grace Townhomes":              { phone: "(972) 878-2040 Ext. 227", folderName: "Grace Townhomes",          suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "Grove Park Terrace":           { phone: "(972) 937-5414 Ext. 265", folderName: "Grove Park Terrace",       suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "La Promesa":                   { phone: "(432) 319-8106 Ext. 269", folderName: "La Promesa",               suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "New Wilmington Arms":          { phone: "(323) 456-7800 Ext. 211", folderName: "New Wilmington Arms",      suffix: "",           region: "Region 2 · OH · TX · CA · MO" },
  "Crossroads of Lee Summit":     { phone: "(816) 554-6240 Ext. 273", folderName: "Crossroads of Lees Summit",suffix: "",           region: "Region 2 · OH · TX · CA · MO" },

  // ── Region 3 · LA · FL ──
  "Gates on Manhattan":           { phone: "(504) 362-9794 Ext. 284", folderName: "Gates on Manhattan",       suffix: "",           region: "Region 3 · LA · FL" },
  "Ruby Diamond":                 { phone: "(504) 340-1882 Ext. 287", folderName: "Ruby Diamond",             suffix: "",           region: "Region 3 · LA · FL" },
  "Star Homes":                   { phone: "(504) 340-1882 Ext. 288", folderName: "Star Homes",               suffix: "",           region: "Region 3 · LA · FL" },
  "Thibodaux (Colonial Estates)": { phone: "(985) 447-6530 Ext. 289", folderName: "Colonial Estates",         suffix: "",           region: "Region 3 · LA · FL" },
  "Marrero 3":                    { phone: "(504) 340-1882 Ext. 290", folderName: "Marrero 3",                suffix: "",           region: "Region 3 · LA · FL" },
  "Arbor Crest":                  { phone: "(850) 875-2010 Ext. 291", folderName: "Arbor Crest",              suffix: "",           region: "Region 3 · LA · FL" },
  "Windsor / Yorkshire Village":  { phone: "(318) 631-2630 Ext. 292", folderName: "Windsor Yorkshire Village",suffix: "",           region: "Region 3 · LA · FL" },
  "North Pointe":                 { phone: "(318) 742-5700 Ext. 293", folderName: "North Pointe",             suffix: "",           region: "Region 3 · LA · FL" },
  "Granite Bayou":                { phone: "(318) 687-3886 Ext. 298", folderName: "Granite Bayou",            suffix: "",           region: "Region 3 · LA · FL" },
  "St. Charles Place":            { phone: "(337) 478-5543 Ext. 255", folderName: "St Charles Place",         suffix: "",           region: "Region 3 · LA · FL" },
  "Pelican Bay":                  { phone: "(225) 216-3131 Ext. 257", folderName: "Pelican Bay",              suffix: "",           region: "Region 3 · LA · FL" },
  "Howell Place":                 { phone: "(225) 355-4700 Ext. 258", folderName: "Howell Place",             suffix: "",           region: "Region 3 · LA · FL" },
  "Pirates Bend":                 { phone: "(225) 356-8949 Ext. 260", folderName: "Pirates Bend",             suffix: "",           region: "Region 3 · LA · FL" },

  // ── Region 4 · AR · CA · GA ──
  "NWA":                          { phone: "(323) 917-4300 Ext. 205", folderName: "NWA NW Arkansas",          suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Anaheim":                      { phone: "(310) 438-6502 Ext. 212", folderName: "Anaheim",                  suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Fairfax":                      { phone: "(323) 456-7800",           folderName: "Fairfax",                  suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Urban 1 & 2":                  { phone: "(323) 456-7800",           folderName: "Urban 1 and 2",            suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Midtown Manor":                { phone: "(323) 456-7800",           folderName: "Midtown Manor",            suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Pacific Pointe":               { phone: "(209) 478-0198 Ext. 243", folderName: "Pacific Pointe",           suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Granite Ridge":                { phone: "(209) 474-1863 Ext. 242", folderName: "Granite Ridge",            suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Columbia Village":             { phone: "(209) 588-8000 Ext. 275", folderName: "Columbia Village",         suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Forest View (Senior)":         { phone: "(209) 533-8500 Ext. 277", folderName: "Forest View Senior",       suffix: "(Senior)",   region: "Region 4 · AR · CA · GA" },
  "Oak Hills":                    { phone: "(209) 984-5080 Ext. 279", folderName: "Oak Hills",                suffix: "",           region: "Region 4 · AR · CA · GA" },
  "River Garden":                 { phone: "(916) 922-7058 Ext. 252", folderName: "River Garden",             suffix: "",           region: "Region 4 · AR · CA · GA" },
  "Rivercrest":                   { phone: "(323) 917-4300",           folderName: "Riverchase",               suffix: "",           region: "Region 4 · AR · CA · GA" },

  // ── Region 5 · NC ──
  "Silver Springs Terrace":       { phone: "(828) 322-1129 Ext. 245", folderName: "Silver Springs Terrace",   suffix: "",           region: "Region 5 · NC" },
  "Thomasville Church Homes":     { phone: "(336) 475-2817 Ext. 295", folderName: "Thomasville Church Homes", suffix: "",           region: "Region 5 · NC" },
};

export const PROPERTY_NAMES = Object.keys(PROPERTIES);

export const REGIONS = [
  "Region 1 · FL · MS",
  "Region 2 · OH · TX · CA · MO",
  "Region 3 · LA · FL",
  "Region 4 · AR · CA · GA",
  "Region 5 · NC",
];

export function getDisplayName(propName: string, suffix: string): string {
  if (!suffix) return propName;
  if (propName.toLowerCase().includes(suffix.toLowerCase())) return propName;
  return `${propName} ${suffix}`;
}

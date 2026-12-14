[out:json][timeout:180];
// Modern works to leave out of the relief, frame 50.3985-50.52 N,
// 2.035-2.245 E: the main roads (D928 Hesdin-Fruges-Saint-Omer, D71, D104,
// D107 ...) with their cuttings and banks, the old railway lines
// (Hesdin-Saint-Omer by Blangy and Fruges; closed), quarries, landfill,
// built-up and industrial land, reservoirs and basins, wind turbines, masts,
// sports grounds, the museum and its car park.
(
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"](50.3985,2.035,50.52,2.245);
  way["railway"](50.3985,2.035,50.52,2.245);
  way["cutting"](50.3985,2.035,50.52,2.245);
  way["embankment"](50.3985,2.035,50.52,2.245);
  nwr["man_made"~"^(dam|dyke|embankment|cutting|reservoir_covered|wastewater_plant|water_works|water_tower|weir|spoil_heap|mast|tower|silo|storage_tank)$"](50.3985,2.035,50.52,2.245);
  nwr["landuse"~"^(quarry|landfill|construction|brownfield|railway|industrial|residential|commercial|retail|military|reservoir|basin|farmyard)$"](50.3985,2.035,50.52,2.245);
  nwr["water"~"^(reservoir|basin|lake|pond|fishpond|lagoon|wastewater)$"](50.3985,2.035,50.52,2.245);
  nwr["waterway"~"^(dam|weir)$"](50.3985,2.035,50.52,2.245);
  nwr["power"~"^(generator|plant|substation|line)$"](50.3985,2.035,50.52,2.245);
  nwr["leisure"~"^(golf_course|stadium|pitch|sports_centre|park)$"](50.3985,2.035,50.52,2.245);
  nwr["amenity"="parking"](50.3985,2.035,50.52,2.245);
  nwr["aeroway"](50.3985,2.035,50.52,2.245);
);
out geom;

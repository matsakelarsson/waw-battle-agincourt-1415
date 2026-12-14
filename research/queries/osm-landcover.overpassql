[out:json][timeout:180];
// Woods, scrub, grassland, wetland, orchards and farmland today, in the frame
// of the elevation grid: 50.3985-50.52 N, 2.035-2.245 E (Azincourt, Tramecourt,
// Maisoncelle, Ruisseauville, Blangy-sur-Ternoise, Fressin, Fruges).
(
  nwr["natural"~"^(wood|scrub|heath|grassland|wetland)$"](50.3985,2.035,50.52,2.245);
  nwr["landuse"~"^(forest|meadow|grass|farmland|orchard|allotments|village_green)$"](50.3985,2.035,50.52,2.245);
);
out geom;

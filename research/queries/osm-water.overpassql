[out:json][timeout:180];
// Today's water, frame 50.3985-50.52 N, 2.035-2.245 E: the Ternoise and its
// side streams (the Planquette, the Créquoise ...), ditches and drains, ponds,
// springs, wetlands.
(
  way["waterway"](50.3985,2.035,50.52,2.245);
  relation["waterway"](50.3985,2.035,50.52,2.245);
  nwr["natural"~"^(water|wetland|spring)$"](50.3985,2.035,50.52,2.245);
  nwr["landuse"="basin"](50.3985,2.035,50.52,2.245);
);
out geom;

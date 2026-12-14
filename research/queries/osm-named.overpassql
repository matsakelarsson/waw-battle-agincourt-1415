[out:json][timeout:180];
// Named places and sites, frame 50.3985-50.52 N, 2.035-2.245 E: settlements
// and hamlets, churches and chapels, castles and manors (Tramecourt, the site
// of Azincourt castle), memorials (the Calvaire of the 1415 burial pit, the
// 1415 memorial on the Azincourt-Tramecourt road), the museum, viewpoints,
// named woods and hills.
(
  node["place"](50.3985,2.035,50.52,2.245);
  nwr["place"~"^(village|hamlet|isolated_dwelling|locality|farm)$"](50.3985,2.035,50.52,2.245);
  nwr["historic"](50.3985,2.035,50.52,2.245);
  nwr["heritage"](50.3985,2.035,50.52,2.245);
  nwr["memorial"](50.3985,2.035,50.52,2.245);
  nwr["tourism"~"^(museum|viewpoint|attraction|information)$"](50.3985,2.035,50.52,2.245);
  nwr["amenity"="place_of_worship"](50.3985,2.035,50.52,2.245);
  nwr["building"~"^(church|chapel|castle)$"](50.3985,2.035,50.52,2.245);
  nwr["natural"~"^(peak|hill|ridge|valley|wood)$"]["name"](50.3985,2.035,50.52,2.245);
  nwr["landuse"~"^(forest|farmyard|cemetery)$"]["name"](50.3985,2.035,50.52,2.245);
  nwr["name"~"Azincourt|Tramecourt|Maisoncelle|Ruisseauville|Calvaire|1415|Henri|Henry|Archer|Bataille|Anglais|Charnier|Croix|Abbaye|Prieur",i](50.3985,2.035,50.52,2.245);
);
out geom;

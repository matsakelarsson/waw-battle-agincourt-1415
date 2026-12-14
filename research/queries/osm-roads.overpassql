[out:json][timeout:180];
// Every road, lane and track in the field and its approaches, 50.415-50.50 N,
// 2.07-2.21 E (Blangy-sur-Ternoise to Ruisseauville, Wamin to Ambricourt):
// to match today's lanes with the roads of the Carte d'état-major and Cassini.
(
  way["highway"](50.415,2.07,50.50,2.21);
);
out geom;

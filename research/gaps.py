# Width of the open ground between the woods round the field of Agincourt, for
# notes/topography.md ("The gap, then and now"). At each latitude it takes
# every ring of a set (woods and closes of the etat-major, today's OSM woods,
# the woods proposed for 1415 in notes/places.json), finds where the latitude
# crosses them, and prints the free stretch round the field's axis, in metres
# and yards (1 deg lon = 70,930 m at 50.46 N). Reads downloads only as data.
#   python3 -I research/gaps.py research/downloads research/notes/places.json 50.4555,50.4591,50.4619 [axis_lon]
import json,sys
kx=70930
def xs_at(ring,lat):
    out=[]
    for i in range(len(ring)-1):
        (x1,y1),(x2,y2)=ring[i][:2],ring[i+1][:2]
        if (y1<=lat<y2) or (y2<=lat<y1):
            out.append(x1+(lat-y1)*(x2-x1)/(y2-y1))
    out.sort(); return [(out[i],out[i+1]) for i in range(0,len(out)-1,2)]
def gap(rings,lat,a,lo=2.115,hi=2.17):
    iv=sorted(iv for r in rings for iv in xs_at(r,lat))
    # merge
    m=[]
    for s,e in iv:
        if m and s<=m[-1][1]: m[-1][1]=max(m[-1][1],e)
        else: m.append([s,e])
    free=[]; p=lo
    for s,e in m:
        if s>p: free.append((p,s))
        p=max(p,e)
    if p<hi: free.append((p,hi))
    for s,e in free:
        if s<=a<=e: return s,e,(e-s)*kx
    # covered: nearest
    best=min(free,key=lambda f:min(abs(f[0]-a),abs(f[1]-a)))
    return best[0],best[1],(best[1]-best[0])*kx
def rings_of(g):
    t=g['type']
    if t=='Polygon': return [g['coordinates'][0]]
    if t=='MultiPolygon': return [p[0] for p in g['coordinates']]
    return []
sets={}
D=sys.argv[1]; P=sys.argv[2]
em=json.load(open(f'{D}/topo-em-c_1_1_ocs_ancien.json'))
def th(f): 
    v=[x for x in f['properties'].values() if isinstance(x,str) and x.startswith('EM')]; return v[0] if v else ''
sets['EM woods+closes']=[r for f in em['features'] if th(f) in ('EM9.1','EM7.1EM6.1') for r in rings_of(f['geometry'])]
sets['EM without La Gacogne closes']=[r for f in em['features'] if th(f) in ('EM9.1','EM7.1EM6.1') and not f['id'].endswith('586915') for r in rings_of(f['geometry'])]
osm=json.load(open(f'{D}/osm-landcover.json'))
def osmrings(pred):
    rs=[]
    for e in osm['elements']:
        t=e.get('tags',{})
        if not pred(t): continue
        if 'geometry' in e and e['type']=='way':
            g=[[q['lon'],q['lat']] for q in e['geometry']]
            if g[0]==g[-1]: rs.append(g)
        elif e['type']=='relation':
            for mbr in e.get('members',[]):
                if mbr.get('role')=='outer' and mbr.get('geometry'):
                    g=[[q['lon'],q['lat']] for q in mbr['geometry']]
                    if g[0]==g[-1]: rs.append(g)
    return rs
wood=lambda t:t.get('natural')=='wood' or t.get('landuse')=='forest' or t.get('natural')=='scrub'
sets['OSM woods today']=osmrings(wood)
pl=json.load(open(P))
sets['proposed 1415 woods']=[r for f in pl['features'] if f['properties']['kind']=='woods' for r in rings_of(f['geometry'])]
lats=[float(x) for x in sys.argv[3].split(',')]
a=float(sys.argv[4]) if len(sys.argv)>4 else 2.1425
for name,rs in sets.items():
    print('==',name)
    for lat in lats:
        s,e,w=gap(rs,lat,a)
        print(f'  {lat:.4f}: {s:.4f} - {e:.4f}  {w:5.0f} m  ({w/0.9144:5.0f} yd)  {(lat-50.4491)*111230:5.0f} m N of Maisoncelle church')

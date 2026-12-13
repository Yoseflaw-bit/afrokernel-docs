import json
TM=json.load(open('timing.json'))
P={p['i']:(p['start'],p['end']) for p in TM['phrases']}
DUR=TM['dur']
FPS=30
NFR=int(round(DUR*FPS))
END=NFR/FPS
# ---- typed commands: (text, type_start, type_end, enter_time, output_time, output_lines)
PROMPT='penguin@server:~$ '
TYPED={
 'hello': ('echo "Hello, world"', P[6][0]+0.05, P[6][1]-0.05, P[7][0]+0.30, P[8][0]+0.10, ['Hello, world']),
 'whoami':('whoami', P[9][0], P[9][0]+0.38, P[9][1]-0.02, P[10][0]+0.05, ['penguin']),
 'pwd':   ('pwd',    P[11][0], P[11][0]+0.30, P[11][1]-0.05, P[12][0]+0.02, ['/home/penguin']),
 'ls':    ('ls',     P[13][0], P[13][0]+0.20, P[13][1]-0.05, P[14][0]+0.02, ['Documents  Music  photos  notes.txt']),
 'cd':    ('cd photos', P[15][0]-0.05, P[15][1]+0.05, P[16][0]+0.15, P[16][0]+0.25, []),
 'mv':    ('mv *.jpg photos/', P[19][0]+0.05, P[19][0]+0.95, P[19][0]+1.05, P[19][0]+1.15, []),
}
COUNT=(P[19][0]+1.15, P[19][1]+0.05)     # 0 -> 1000 counter
DRAG=(P[20][0], P[22][0]-0.1)             # mouse drags
# ---- sound events
def events():
    ev=[]
    ev+= [(0.02,'stamp',1.0),(P[1][0]-0.02,'stamp',0.9),(P[2][0]-0.02,'stamp',0.9)]
    ev+= [(P[3][0]-0.15,'whoosh',0.7)]
    ev+= [(P[4][0]-0.9,'riser',0.6),(P[5][0]-0.03,'impact',1.0)]
    for k,(txt,a,b,ent,out,lines) in TYPED.items():
        n=len(txt)
        for i in range(n):
            ev.append((a+(b-a)*i/max(1,n-1),'key',0.45))
        ev.append((ent,'enter',0.8))
        if lines: ev.append((out,'pop',0.35))
    ev+= [(P[17][0]-0.12,'whoosh',0.7)]
    for i in range(4): ev.append((P[17][0]+0.5+i*0.55,'pop',0.45))
    ev+= [(P[18][0]-0.05,'impact',1.0),(P[18][0]-0.05,'bassdrop',0.9)]
    a,b=COUNT
    t=a
    while t<b: ev.append((t,'tick',0.25)); t+=0.045
    ev+= [(b,'ding',0.7)]
    ev+= [(P[20][0]-0.12,'whoosh',0.6)]
    a,b=DRAG; t=a+0.3
    while t<b-0.2: ev.append((t,'click',0.5)); t+=0.42
    ev+= [(P[22][0]-0.15,'whoosh',0.7),(P[23][0]-0.6,'riser',0.55)]
    return sorted(ev)

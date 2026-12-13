import re, json, subprocess
SCRIPT=open('script.txt').read()
phr=[p.strip() for p in re.split(r'\[\[slnc \d+\]\]|\n',SCRIPT) if p.strip()]
out=subprocess.run(["ffmpeg","-hide_banner","-i","ep2.aiff","-af","silencedetect=noise=-38dB:d=0.08","-f","null","-"],capture_output=True,text=True).stderr
ss=[float(x) for x in re.findall(r"silence_start: ([0-9.]+)",out)]; se=[float(x) for x in re.findall(r"silence_end: ([0-9.]+)",out)]
DUR=float(re.search(r"Duration: 00:00:([0-9.]+)",out).group(1))
sp=[];t=0
for a,b in zip(ss,se):
    if a>t+0.03: sp.append((t,a))
    t=b
if t<DUR-0.03: sp.append((t,DUR))
def syl(w):
    w=w.lower(); n=0
    for word in re.findall(r"[a-z']+",w):
        if len(word)==1: n+=1; continue   # spelled letters P W D
        g=len(re.findall(r"[aeiouy]+",word))
        if word.endswith("e") and g>1 and not word.endswith(("le","ee")): g-=1
        n+=max(1,g)
    return n
# each phrase may span several speech intervals, and a speech interval holds exactly one phrase or part of one
# DP: assign consecutive speech intervals to phrases (each phrase >=1 interval)
S=[syl(p) for p in phr]; N,M=len(phr),len(sp)
best=None
for k in [x/1000 for x in range(120,260,5)]:
    INF=1e18; dp=[[INF]*(M+1) for _ in range(N+1)]; bk={}; dp[0][0]=0
    for i in range(1,N+1):
        for j in range(1,M+1):
            for j0 in range(j-1,-1,-1):
                if dp[i-1][j0]>=INF: continue
                d=sp[j-1][1]-sp[j0][0]
                c=dp[i-1][j0]+(d-k*S[i-1])**2
                if c<dp[i][j]: dp[i][j]=c; bk[(i,j)]=j0
    if best is None or dp[N][M]<best[0]: best=(dp[N][M],k,bk)
cost,k,bk=best; i,j=N,M; A=[]
while i>0:
    j0=bk[(i,j)]; A.append((i-1,j0,j)); i,j=i-1,j0
A.reverse()
words=[]; phrases=[]
for pi,j0,j1 in A:
    ivs=sp[j0:j1]; a,b=ivs[0][0],ivs[-1][1]
    phrases.append({"i":pi,"text":phr[pi],"start":round(a,3),"end":round(b,3)})
    ws=phr[pi].split(); wsy=[syl(w)+0.4 for w in ws]; tot=sum(wsy)
    # map cumulative syllable fraction onto the speech time inside this phrase (skipping inner gaps)
    speech=sum(y-x for x,y in ivs)
    def at(frac):
        x=frac*speech
        for p,q in ivs:
            if x<=q-p: return p+x
            x-=q-p
        return b
    acc=0
    for w,s in zip(ws,wsy):
        words.append({"w":w,"p":pi,"t0":round(at(acc/tot),3),"t1":round(at((acc+s)/tot),3)}); acc+=s
json.dump({"phrases":phrases,"words":words,"dur":DUR},open('timing.json','w'),indent=1)
print("rate",k,"cost",round(cost,3))
for p in phrases: print(f'{p["i"]:2d} {p["start"]:6.2f}-{p["end"]:6.2f} {p["text"]}')

import numpy as np, subprocess, scipy.signal as sg, plan
SR=48000; END=plan.END; N=int(END*SR)
rng=np.random.default_rng(7)
def env(n,a=0.002,d=0.1):
    t=np.arange(n)/SR; e=np.exp(-t/d); na=max(1,int(a*SR)); e[:na]*=np.linspace(0,1,na); return e
def bp(x,lo,hi,o=2): return sg.sosfilt(sg.butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sg.sosfilt(sg.butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sg.sosfilt(sg.butter(o,f,'high',fs=SR,output='sos'),x)
def sine_sweep(f0,f1,dur,curve=6):
    t=np.arange(int(dur*SR))/SR; f=f1+(f0-f1)*np.exp(-t*curve/dur*3); return np.sin(2*np.pi*np.cumsum(f)/SR)
S={}
n=int(0.06*SR); x=bp(rng.standard_normal(n),1800,5500)*env(n,0.0005,0.008)+0.5*np.sin(2*np.pi*190*np.arange(n)/SR)*env(n,0.0005,0.01)
S['key']=x
n=int(0.12*SR); S['enter']=bp(rng.standard_normal(n),900,4000)*env(n,0.0005,0.02)*1.3+np.sin(2*np.pi*110*np.arange(n)/SR)*env(n,0.001,0.03)
n=int(0.5*SR); S['stamp']=lp(rng.standard_normal(n),900)*env(n,0.001,0.05)*2+sine_sweep(160,55,0.5)*env(n,0.002,0.12)*1.2
n=int(0.45*SR); t=np.arange(n)/SR; w=rng.standard_normal(n)
fc=600+3500*np.sin(np.pi*t/t[-1])**2
S['whoosh']=np.concatenate([bp(w[i:i+2400],max(200,fc[i]*0.6),min(20000,fc[i]*1.4)) for i in range(0,n,2400)])[:n]*np.sin(np.pi*t/t[-1])**2*1.4
n=int(1.0*SR); S['impact']=sine_sweep(140,38,1.0,4)*env(n,0.002,0.35)*1.4+lp(rng.standard_normal(n),2500)*env(n,0.001,0.06)*1.2
n=int(1.4*SR); S['bassdrop']=sine_sweep(90,32,1.4,2)*env(n,0.003,0.6)*1.1
n=int(0.9*SR); t=np.arange(n)/SR
r=bp(rng.standard_normal(n),300,6000)*(t/t[-1])**2*0.7+np.sin(2*np.pi*np.cumsum(200+700*(t/t[-1])**2)/SR)*(t/t[-1])**2*0.35
S['riser']=r
n=int(0.09*SR); t=np.arange(n)/SR; S['pop']=np.sin(2*np.pi*np.cumsum(500+900*t/t[-1])/SR)*env(n,0.001,0.03)
n=int(0.03*SR); S['tick']=hp(rng.standard_normal(n),4000)*env(n,0.0003,0.004)+np.sin(2*np.pi*2200*np.arange(n)/SR)*env(n,0.0003,0.006)*0.5
n=int(1.2*SR); t=np.arange(n)/SR; S['ding']=(np.sin(2*np.pi*1046.5*t)+0.6*np.sin(2*np.pi*1568*t)+0.3*np.sin(2*np.pi*2093*t))*env(n,0.002,0.35)*0.6
n=int(0.05*SR); S['click']=bp(rng.standard_normal(n),2000,7000)*env(n,0.0003,0.006)+bp(rng.standard_normal(n),2000,7000)*np.r_[np.zeros(int(0.02*SR)),env(n-int(0.02*SR),0.0003,0.005)]
for k in S: S[k]=S[k]/np.max(np.abs(S[k]))
sfx=np.zeros(N+SR*2)
for t0,k,g in plan.events():
    i=int(t0*SR); x=S[k]*g*(0.85+0.3*rng.random() if k=='key' else 1)
    if i<0: continue
    sfx[i:i+len(x)]+=x
sfx=sfx[:N]
# ---------------- music: lo-fi beat, bars fitted exactly to the loop length
BARS=14; bar=END/BARS; beat=bar/4
mus=np.zeros(N+SR*3); padbus=np.zeros_like(mus)
def note(m): return 440*2**((m-69)/12)
prog=[[57,60,64,67],[53,57,60,64],[48,52,55,60],[55,59,62,65]]   # Am7 Fmaj7 C G7
bassn=[45,41,48,43]
drop=(plan.P[18][0]-0.05, plan.P[19][0])   # 'real power' moment: only pad + bass drop
for b in range(BARS):
    t0=b*bar; ch=prog[b%4]
    n=int(bar*SR)+int(0.5*SR); t=np.arange(n)/SR
    a=np.minimum(1,t/0.25)*np.exp(-np.maximum(0,t-bar)/0.25)
    pad=sum(np.sin(2*np.pi*note(m)*t*(1+dt))+0.25*np.sin(4*np.pi*note(m)*t) for m in ch for dt in (-0.0015,0.0015))
    i=int(t0*SR); padbus[i:i+n]+=pad*a*0.06
    for k,off in enumerate([0,2.5,3]):  # bass plucks
        tb=t0+off*beat; i=int(tb*SR); m=int(0.5*SR); tt=np.arange(m)/SR
        mus[i:i+m]+=np.sin(2*np.pi*note(bassn[b%4])*tt)*np.exp(-tt/0.22)*0.35
    for k in range(4):
        tb=t0+k*beat
        if drop[0]<=tb<drop[1]: continue
        i=int(tb*SR)
        if k in (0,2):
            m=int(0.3*SR); mus[i:i+m]+=sine_sweep(110,48,0.3,5)*env(m,0.001,0.12)*0.6
        else:
            m=int(0.2*SR); mus[i:i+m]+=bp(rng.standard_normal(m),1200,6000)*env(m,0.001,0.06)*0.25+np.sin(2*np.pi*185*np.arange(m)/SR)*env(m,0.001,0.04)*0.15
        for h in (0,0.5):
            th=tb+h*beat; i=int(th*SR); m=int(0.04*SR)
            mus[i:i+m]+=hp(rng.standard_normal(m),7000)*env(m,0.0005,0.012)*0.08
mus=lp(mus+padbus,5500)
# wrap the tail of the music past END back onto the start, so the loop is seamless
tail=mus[N:N+SR*3]; mus=mus[:N].copy(); mus[:len(tail)]+=tail
# ---------------- voice
subprocess.run(['ffmpeg','-v','error','-y','-i','ep2.aiff','-ar',str(SR),'-ac','1','-f','f32le','voice.raw'],check=True)
v=np.fromfile('voice.raw',np.float32).astype(np.float64)
v=np.pad(v,(0,max(0,N-len(v))))[:N]
# gentle voice polish: high-pass rumble, a little presence
v=hp(v,80); v=v+0.25*bp(v,2500,6000)
# ducking envelope from voice
e=np.abs(v); e=lp(e,6); e=e/np.percentile(e,95); e=np.clip(e,0,1)
duck=1-0.55*e
def rms(x): return np.sqrt(np.mean(x**2))
v=v/rms(v)*0.1
mix_m=v+sfx*0.09+mus*duck/rms(mus)*0.022
mix_n=v+sfx*0.09
for name,m in (('mix_music',mix_m),('mix_nomusic',mix_n)):
    st=np.stack([m,m],1).astype(np.float32); st.tofile(name+'.raw')
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',name+'.raw',
                    '-af','loudnorm=I=-14:TP=-1.0:LRA=11','-ar',str(SR),name+'.wav'],check=True)
print('music bar',round(bar,3),'bpm',round(240/bar,2))

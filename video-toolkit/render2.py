import json, subprocess, os, sys, math, hashlib, functools
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
import plan
from plan import P, TYPED, COUNT, DRAG, FPS, NFR, END
W,H=1080,1920; PX,PY,PW,PH=40,170,1000,920
INK=(20,20,20); GOLD=(229,184,11); GOLDD=(184,138,0); NAVY=(14,22,33); RED=(229,57,53); GREEN=(59,209,111)
FD='/usr/share/fonts/opentype/inter/'
@functools.lru_cache(None)
def font(w,s):
    return ImageFont.truetype({'black':FD+'Inter-Black.otf','xb':FD+'Inter-ExtraBold.otf','b':FD+'Inter-Bold.otf','sb':FD+'Inter-SemiBold.otf',
        'mono':'/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf','monor':'/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'}[w],s)
os.makedirs('a',exist_ok=True); os.makedirs('out',exist_ok=True)
@functools.lru_cache(None)
def sprite(svg_inner,w,h):
    key=hashlib.md5(f'{w}{h}{svg_inner}'.encode()).hexdigest()[:14]; p=f'a/s_{key}.png'
    if not os.path.exists(p):
        open(p+'.svg','w').write(f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}'>{svg_inner}</svg>")
        subprocess.run(['rsvg-convert',p+'.svg','-o',p+'.tmp.png'],check=True); os.replace(p+'.tmp.png',p)
    im=cv2.imread(p,-1).astype(np.float32)
    return im[:,:,:3], im[:,:,3:]/255.0
def blend(cv,spr,x,y,a=1.0):
    rgb,al=spr; h,w=al.shape[:2]; x=int(round(x)); y=int(round(y))
    if a<=0.002: return
    x0,y0=max(0,x),max(0,y); x1,y1=min(cv.shape[1],x+w),min(cv.shape[0],y+h)
    if x1<=x0 or y1<=y0: return
    r=rgb[y0-y:y1-y,x0-x:x1-x]; m=al[y0-y:y1-y,x0-x:x1-x]*a
    roi=cv[y0:y1,x0:x1]; roi[:]=roi*(1-m)+r*m
def blend_c(cv,spr,cx,cy,a=1.0,s=1.0,ang=0.0):
    rgb,al=spr
    if abs(s-1)>1e-3 or abs(ang)>1e-3:
        h,w=al.shape[:2]; d=int(math.hypot(w,h)*max(1,s))+4
        M=cv2.getRotationMatrix2D((w/2,h/2),ang,s); M[0,2]+=d/2-w/2; M[1,2]+=d/2-h/2
        rgba=np.dstack([rgb,al[:,:,0]*255])
        o=cv2.warpAffine(rgba,M,(d,d),flags=cv2.INTER_LINEAR,borderValue=(0,0,0,0))
        spr=(o[:,:,:3],o[:,:,3:]/255.0)
    h,w=spr[1].shape[:2]; blend(cv,spr,cx-w/2,cy-h/2,a)
def ease(p): p=min(max(p,0.0),1.0); return 1-(1-p)**3
def back(p):  # overshoot pop
    p=min(max(p,0.0),1.0); c=1.7; return 1+(c+1)*(p-1)**3+c*(p-1)**2
def hexc(c): return '#%02x%02x%02x'%c
def bgr(c): return (c[2],c[1],c[0])
# ------------------------------------------------ text layer (PIL), queued per frame
class TL:
    def __init__(s): s.items=[]
    def add(s,x,y,txt,f,fill,anchor='mm',a=1.0,stroke=0,sfill=INK): s.items.append((x,y,txt,f,fill,anchor,a,stroke,sfill))
def draw_texts(cv8,tl):
    if not tl.items: return cv8
    im=Image.fromarray(cv8[:,:,::-1]).convert('RGBA'); lay=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(lay)
    for x,y,txt,f,fill,anchor,a,st,sf in tl.items:
        al=int(255*min(1,max(0,a)))
        if al==0: continue
        d.text((x,y),txt,font=f,fill=fill+(al,),anchor=anchor,stroke_width=st,stroke_fill=sf+(al,))
    im=Image.alpha_composite(im,lay)
    return np.array(im.convert('RGB'))[:,:,::-1].copy()
# ------------------------------------------------ sprites
def rack_svg(w=250,h=560):
    s=f"<rect x='3' y='3' width='{w-6}' height='{h-6}' rx='16' fill='#1C2531' stroke='#3A4757' stroke-width='5'/>"
    for i in range(8):
        y=26+i*66
        s+=f"<rect x='20' y='{y}' width='{w-40}' height='52' rx='8' fill='#121A24' stroke='#2C3746' stroke-width='3'/>"
        for k in range(5): s+=f"<rect x='{36+k*14}' y='{y+14}' width='6' height='24' rx='3' fill='#2E3B4C'/>"
    return sprite(s,w,h)
def stamp_svg(text,w,h,fs,ang=0):
    s=(f"<g transform='rotate({ang} {w/2} {h/2})'><rect x='{w*0.06}' y='{h*0.14}' width='{w*0.88}' height='{h*0.72}' rx='18' fill='#0E1621' fill-opacity='0.88' stroke='#E53935' stroke-width='12'/>"
       f"<text x='{w/2}' y='{h/2+fs*0.36}' font-family='Inter' font-weight='900' font-size='{fs}' fill='#FF4D47' text-anchor='middle' letter-spacing='3'>{text}</text></g>")
    return sprite(s,w,h)
def term_svg(w,h,title='penguin@server: ~'):
    s=(f"<rect x='3' y='3' width='{w-6}' height='{h-6}' rx='22' fill='#0D1117' stroke='#30363D' stroke-width='5'/>"
       f"<path d='M3 25 a22 22 0 0 1 22 -22 h{w-50} a22 22 0 0 1 22 22 v35 h-{w-6} z' fill='#1F242C'/>"
       +"".join(f"<circle cx='{36+i*34}' cy='34' r='11' fill='{c}'/>" for i,c in enumerate(['#FF5F57','#FEBC2E','#28C840']))
       +f"<text x='{w/2}' y='43' font-family='DejaVu Sans Mono' font-size='24' fill='#8B949E' text-anchor='middle'>{title}</text>")
    return sprite(s,w,h)
def chip_svg(text,w,h,on,fs=34,mono=False):
    fam="DejaVu Sans Mono" if mono else "Inter"
    fill='#E5B80B' if on else '#1F242C'; tc='#141414' if on else '#6E7681'; st='#B88A00' if on else '#30363D'
    return sprite(f"<rect x='3' y='3' width='{w-6}' height='{h-6}' rx='{(h-6)/2}' fill='{fill}' stroke='{st}' stroke-width='5'/>"
                  f"<text x='{w/2}' y='{h/2+fs*0.36}' font-family='{fam}' font-weight='800' font-size='{fs}' fill='{tc}' text-anchor='middle'>{text}</text>",w,h)
def key_svg(pressed):
    o=10 if pressed else 0
    return sprite(f"<rect x='10' y='{22}' width='300' height='140' rx='26' fill='#8A6A00'/>"
                  f"<rect x='10' y='{8+o}' width='300' height='{140-o}' rx='26' fill='#E5B80B' stroke='#B88A00' stroke-width='6'/>"
                  f"<text x='160' y='{92+o/2}' font-family='Inter' font-weight='900' font-size='58' fill='#141414' text-anchor='middle'>ENTER ⏎</text>",320,170)
def file_svg():
    return sprite("<path d='M6 4 h38 l18 18 v56 a4 4 0 0 1 -4 4 h-52 a4 4 0 0 1 -4 -4 v-70 a4 4 0 0 1 4 -4 z' fill='#FFFFFF' stroke='#141414' stroke-width='4'/>"
                  "<path d='M44 4 v18 h18' fill='none' stroke='#141414' stroke-width='4'/><rect x='10' y='50' width='44' height='20' rx='4' fill='#3C6EB4'/>"
                  "<text x='32' y='66' font-family='Inter' font-weight='900' font-size='15' fill='#fff' text-anchor='middle'>JPG</text>",68,88)
def folder_svg(w=300,h=230):
    return sprite(f"<path d='M8 40 q0 -30 30 -30 h80 l30 34 h120 q26 0 26 26 v130 q0 22 -22 22 h-238 q-26 0 -26 -26 z' fill='#E5B80B' stroke='#141414' stroke-width='6'/>"
                  f"<text x='{w/2}' y='170' font-family='DejaVu Sans Mono' font-weight='700' font-size='34' fill='#141414' text-anchor='middle'>photos/</text>",w,h)
def cursor_svg():
    return sprite("<path d='M6 4 L6 70 L22 55 L34 82 L46 76 L34 50 L56 50 Z' fill='#FFFFFF' stroke='#141414' stroke-width='5' stroke-linejoin='round'/>",64,90)
def globe_svg(r=290):
    d=2*r+40
    return sprite(f"<defs><radialGradient id='g'><stop offset='0.7' stop-color='#E5B80B' stop-opacity='0.35'/><stop offset='1' stop-color='#E5B80B' stop-opacity='0'/></radialGradient></defs>"
                  f"<circle cx='{d/2}' cy='{d/2}' r='{r+20}' fill='url(#g)'/><circle cx='{d/2}' cy='{d/2}' r='{r}' fill='#13233A' stroke='#E5B80B' stroke-width='6'/>",d,d)
def bolt_svg():
    return sprite("<path d='M120 0 L20 170 L95 170 L60 320 L200 120 L120 120 L170 0 Z' fill='#E5B80B'/>",220,320)
def glow(w,h,col,sig):
    yy,xx=np.mgrid[0:h,0:w]; g=np.exp(-(((xx-w/2)**2+(yy-h/2)**2)/(2*sig**2)))
    return (np.ones((h,w,3),np.float32)*np.array(bgr(col),np.float32), g[:,:,None].astype(np.float32))
GLOW=glow(PW,PH,GOLD,260)
RGLOW=glow(480,440,GOLD,70)
# ------------------------------------------------ scenes
def led_rack(cv,x,y,t,seed,dim=1.0):
    blend(cv,rack_svg(),x,y)
    for i in range(8):
        for k in range(2):
            ph=(seed*7+i*3+k*5)
            on=((int(t*5)+ph)%5)!=0 if k==0 else ((int(t*3.3)+ph)%3)==0
            c=(111,209,59) if k==0 else (11,184,229)
            cx=x+250-46+k*20; cy=y+26+i*66+26
            col=tuple(int(v*(1 if on else 0.22)*dim) for v in c)
            cv2.circle(cv,(cx,cy),6,col,-1,cv2.LINE_AA)
def racks(cv,t,dim=1.0):
    for j,x in enumerate((60,375,690)): led_rack(cv,x,330,t,j,dim)
SC=[ (0,0.0), (1,P[3][0]-0.05), (2,P[5][0]-0.03), (3,P[6][0]-0.10), (4,P[9][0]-0.25), (5,P[17][0]-0.12),
     (6,P[18][0]-0.08), (7,P[19][0]-0.10), (8,P[20][0]-0.12), (9,P[22][0]-0.12) ]
def scene_of(t):
    s=0
    for k,a in SC:
        if t>=a: s=k
    return s
def sc_start(k): return dict(SC)[k]
def cam_settle(t,t0,amt=0.06,d=0.28): return 1+amt*(1-ease((t-t0)/d))
def draw_scene(t):
    k=scene_of(t); t0=sc_start(k); lt=t-t0
    cv=np.zeros((PH,PW,3),np.float32); tl=TL(); scale=1.0; shake=(0,0); flash=0
    if k in (0,1,9):
        cv[:]=bgr(NAVY)
        racks(cv,t,0.55 if k==1 else 1.0)
    if k==0:
        scale=1+0.045*(t/SC[1][1])
        sh=8*math.exp(-t*10)*math.sin(t*90)
        blend_c(cv,stamp_svg('NO SCREEN',880,230,118),PW/2+sh,175,1,1,-4)
        for (pi,txt,y,ang) in ((1,'NO MOUSE',470,5),(2,'NO DESKTOP',690,-3)):
            a=P[pi][0]-0.04
            if t>=a:
                p=(t-a)/0.14; s=1.45-0.45*ease(p)
                blend_c(cv,stamp_svg(txt,720,190,96),PW/2,y,min(1,p*1.6),s,ang)
                if t-a<0.25: shake=(6*math.sin((t-a)*120)*(1-(t-a)/0.25),0)
    elif k==1:
        cv2.rectangle(cv,(0,0),(PW,PH),(0,0,0),-1) if False else None
        cv*=0.55
        q=P[4][0]
        if t<q+0.15:
            pul=1+0.04*math.sin(lt*8)
            tl.add(PW/2,470,'?',font('black',int(430*pul*back(lt/0.3) if lt<0.3 else 430*pul)),GOLD,a=1-ease((t-q)/0.15) if t>q else 1)
            tl.add(PW/2,95,'So… how do people',font('black',64),(255,255,255),a=ease(lt/0.2))
            tl.add(PW/2,175,'control them?',font('black',64),GOLD,a=ease(lt/0.2))
        if t>=q:
            p=ease((t-q)/0.9); scale=1+0.55*p
            # glowing prompt on the middle rack
            a=ease((t-q-0.15)/0.3)
            cv2.rectangle(cv,(395,330+26+3*66),(605,330+26+3*66+52),(0,0,0),-1)
            blend_c(cv,RGLOW,500,330+26+3*66+26,0.8*a)
            tl.add(500,330+26+3*66+28,'>_' if int(t*4)%2==0 else '>',font('mono',48),GOLD,a=a)
    elif k==2:
        cv[:]=(14,11,9)
        blend(cv,term_svg(920,800),40,60)
        scale=cam_settle(t,t0,0.14,0.5); flash=max(0,0.75*(1-lt/0.3))
        tl.add(PW/2,330,'THE',font('black',80),(255,255,255),a=ease(lt/0.15))
        tl.add(PW/2,450,'TERMINAL',font('black',150),GOLD,a=ease(lt/0.15),stroke=0)
        tl.add(120,650,'penguin@server:~$',font('mono',40),(126,231,135),'lm')
        if int(t*2.5)%2==0: cv2.rectangle(cv,(560,628),(584,672),bgr(GOLD),-1)
    elif k in (3,):
        cv[:]=(14,11,9); scale=cam_settle(t,t0)
        for i,(lab,pi) in enumerate((('1  TYPE',6),('2  ENTER',7),('3  DONE',8))):
            on=t>=P[pi][0]
            blend_c(cv,chip_svg(lab,290,84,on,34),PW/2+(i-1)*310,62,1,1+0.08*(1-ease((t-P[pi][0])/0.2)) if on else 1)
        blend(cv,term_svg(920,500),40,130)
        term_lines(tl,cv,t,['hello'],60,215,44)
        ka=P[7][0]-0.05
        if t>=ka:
            pr=abs(t-TYPED['hello'][3])<0.12
            blend_c(cv,key_svg(pr),PW/2,780,ease((t-ka)/0.15),back((t-ka)/0.25))
    elif k==4:
        cv[:]=(14,11,9)
        order=['whoami','pwd','ls','cd']; lab={'whoami':'your username','pwd':'where you are','ls':"what's in here",'cd':'move somewhere else'}
        cur=0
        for i,c in enumerate(order):
            if t>=TYPED[c][1]-0.1: cur=i
        c=order[cur]; ca=TYPED[c][1]-0.1; p=ease((t-ca)/0.22)
        scale=1+0.035*(1-ease((t-ca)/0.3))
        blend(cv,sprite("<rect x='3' y='3' width='914' height='254' rx='26' fill='#E5B80B' stroke='#B88A00' stroke-width='6'/>",920,260),40+(1-p)*60,30,p)
        tl.add(90+(1-p)*60,120,c,font('mono',118),INK,'lm',a=p)
        tl.add(92+(1-p)*60,222,'→ '+lab[c],font('xb',52),INK,'lm',a=p)
        tl.add(880,72,f'{cur+1}/4',font('black',40),INK,'rm',a=1)
        blend(cv,term_svg(920,560),40,320)
        term_lines(tl,cv,t,order,60,410,42,maxlines=10)
    elif k==5:
        cv[:]=bgr(NAVY); scale=1+0.012*lt
        g=globe_svg(); cx,cy=500,480; r=290
        blend_c(cv,g,cx,cy)
        for j in range(6):
            ph=(j/6+t*0.12)%1.0; ax=abs(math.cos(ph*math.pi))*r
            cv2.ellipse(cv,(cx,cy),(int(ax),r),0,0,360,bgr(GOLDD),2,cv2.LINE_AA)
        for lat in (-0.6,-0.3,0,0.3,0.6):
            yy=int(cy+lat*r); hw=int(r*math.sqrt(1-lat*lat))
            cv2.ellipse(cv,(cx,yy),(hw,int(hw*0.12)),0,0,360,bgr(GOLDD),2,cv2.LINE_AA)
        pins=[(-0.5,-0.45),(0.35,-0.6),(0.6,-0.1),(-0.2,0.05),(0.15,0.4),(-0.65,0.3),(0.45,0.55),(-0.05,-0.75),(0.75,0.25),(-0.4,0.7)]
        for i,(px,py) in enumerate(pins):
            a=P[17][0]+0.15+i*0.3
            if t>=a:
                pp=ease((t-a)/0.2); x,y=int(cx+px*r),int(cy+py*r)
                rr=int(10+28*((t-a)%1.2)/1.2)
                cv2.circle(cv,(x,y),rr,bgr(GOLD),2,cv2.LINE_AA)
                cv2.circle(cv,(x,y),int(11*pp),(111,209,59),-1,cv2.LINE_AA)
        for i,(c,x,y) in enumerate((('whoami',170,170),('pwd',830,170),('ls',170,800),('cd',830,800))):
            a=P[17][0]+0.5+i*0.55
            if t>=a: blend_c(cv,chip_svg(c,250,90,True,44,True),x,y,ease((t-a)/0.12),back((t-a)/0.3))
        # title appears on 'Earth'
        tl.add(PW/2,60,'4 commands',font('black',58),(255,255,255),a=ease(lt/0.2))
    elif k==6:
        cv[:]=(8,8,8)
        pul=0.6+0.4*math.sin(lt*6)
        blend(cv,GLOW,0,0,0.55*pul)
        blend_c(cv,bolt_svg(),PW/2,460,0.25,2.2,0)
        scale=cam_settle(t,t0,0.18,0.45); flash=max(0,0.6*(1-lt/0.25))
        sx=10*math.exp(-lt*7)*math.sin(lt*70)
        tl.add(PW/2+sx,330,'REAL',font('black',230),(255,255,255),a=ease(lt/0.12))
        tl.add(PW/2-sx,560,'POWER',font('black',230),GOLD,a=ease((lt-0.15)/0.12))
    elif k==7:
        cv[:]=(14,11,9); scale=cam_settle(t,t0)
        blend(cv,term_svg(920,230),40,30)
        term_lines(tl,cv,t,['mv'],60,115,48,show_final_prompt=False)
        fs=file_svg(); fo=folder_svg()
        a,b=COUNT; prog=0 if t<a else min(1,(t-a)/(b-a))
        blend_c(cv,fo,760,560)
        n=30
        for i in range(n):
            gx,gy=110+(i%6)*62,330+(i//6)*84
            st=a+(b-a)*i/n*0.85
            if t<st: blend_c(cv,fs,gx,gy)
            elif t<st+0.25:
                q=ease((t-st)/0.25); x=gx+(760-gx)*q; y=gy+(540-gy)*q-160*math.sin(q*math.pi)
                blend_c(cv,fs,x,y,1,1-0.5*q,q*40)
        cnt=int(1000*prog)
        if prog>=1:
            tl.add(PW/2,820,'✓ 1,000 files moved',font('black',72),GREEN)
        else:
            tl.add(PW/2,820,f'{cnt:,} files moved',font('black',72),(255,255,255) if t>=a else (110,118,129))
    elif k==8:
        cv[:]=(255,255,255); scale=1+0.025*lt
        tl.add(PW/2,80,'With a mouse…',font('black',70),INK,a=ease(lt/0.2))
        fs=file_svg(); fo=folder_svg(); blend_c(cv,fo,770,400)
        for i in range(24):
            blend_c(cv,fs,110+(i%5)*62,230+(i//5)*84)
        a,b=DRAG; c0=a+0.3; per=0.42
        done=0 if t<c0 else int((t-c0)/per)
        if t>=c0 and t<b-0.15:
            q=((t-c0)%per)/per; e=ease(q)
            x=230+(760-230)*e; y=330+(400-330)*e-110*math.sin(e*math.pi)
            blend_c(cv,fs,x,y,1,1.15)
            blend_c(cv,cursor_svg(),x+30,y+40)
        else:
            blend_c(cv,cursor_svg(),260,370)
        tl.add(PW/2,730,f'Drag {min(max(done+1,1),1000)} of 1,000',font('black',66),INK)
        if t>=P[21][0]:
            q=t-P[21][0]
            tl.add(PW/2,840,f'…only {1000-min(done+1,1000):,} to go',font('black',58),RED,a=ease(q/0.15))
    elif k==9:
        racks(cv,t,0.5)
        for x in (60,375,690):
            cv2.rectangle(cv,(x+20,330+26),(x+230,330+26+52),(0,0,0),-1)
            tl.add(x+125,330+26+28,'>_',font('mono',40),GOLD)
        a=P[22][0]
        fade=1-ease((t-(P[23][0]+0.05))/0.3)
        tl.add(PW/2,130,'Learn the',font('black',96),(255,255,255),a=ease((t-a)/0.2)*fade)
        tl.add(PW/2,245,'terminal first.',font('black',96),GOLD,a=ease((t-a-0.25)/0.2)*fade)
    if flash>0: cv[:]=cv*(1-flash)+255*flash
    cv8=np.clip(cv,0,255).astype(np.uint8)
    cv8=draw_texts(cv8,tl)
    if abs(scale-1)>1e-4 or shake!=(0,0):
        M=cv2.getRotationMatrix2D((PW/2,PH/2),0,scale); M[0,2]+=shake[0]; M[1,2]+=shake[1]
        cv8=cv2.warpAffine(cv8,M,(PW,PH),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return cv8
def term_lines(tl,cv,t,keys,x,y,lh,maxlines=99,show_final_prompt=True):
    lines=[]; path='~'
    for kk in keys:
        txt,a,b,ent,out,outl=TYPED[kk]
        if t<a: break
        n=len(txt) if t>=b else int(len(txt)*(t-a)/(b-a))+1
        lines.append(('p',f'penguin@server:{path}$ ',txt[:min(n,len(txt))]))
        if t>=out:
            for o in outl: lines.append(('o',o,''))
            if kk=='cd': path='~/photos'
        last_done=t>=ent
    if lines and show_final_prompt and last_done: lines.append(('p',f'penguin@server:{path}$ ',''))
    lines=lines[-maxlines:]
    fm=font('mono',int(lh*0.8))
    cy=y
    for i,(kind,a,b) in enumerate(lines):
        if kind=='p':
            tl.add(x,cy,a,fm,(126,231,135),'ls'); wa=fm.getlength(a)
            tl.add(x+wa,cy,b,fm,(255,255,255),'ls')
            if i==len(lines)-1 and int(t*2.5)%2==0:
                wb=fm.getlength(b); cv2.rectangle(cv,(int(x+wa+wb+4),int(cy-lh*0.7)),(int(x+wa+wb+4+lh*0.5),int(cy+lh*0.12)),bgr(GOLD),-1)
        else:
            tl.add(x,cy,a,fm,(201,209,217),'ls')
        cy+=lh*1.25
# ------------------------------------------------ frame chrome, captions, penguin
base_svg=f"""<rect width='{W}' height='{H}' fill='#FDF6E3'/>
<text x='44' y='112' font-family='Inter' font-size='52' font-weight='900' fill='#141414'>Afro<tspan fill='#C99A06'>Kernel</tspan></text>
<rect x='636' y='66' width='400' height='66' rx='33' fill='#141414'/>
<text x='836' y='110' font-family='Inter' font-size='30' font-weight='800' fill='#E5B80B' text-anchor='middle'>LINUX IN 60s · EP 2</text>
<rect x='{PX-4}' y='{PY-4}' width='{PW+8}' height='{PH+8}' rx='46' fill='#E9DDBF'/>"""
BASE=sprite(base_svg,W,H)[0]
MASK=np.zeros((PH,PW),np.uint8); cv2.rectangle(MASK,(44,0),(PW-44,PH),255,-1); cv2.rectangle(MASK,(0,44),(PW,PH-44),255,-1)
for cx,cy in ((44,44),(PW-45,44),(44,PH-45),(PW-45,PH-45)): cv2.circle(MASK,(cx,cy),44,255,-1,cv2.LINE_AA)
MASK=(MASK.astype(np.float32)/255)[:,:,None]
TM=plan.TM
# caption chunks with display text for spelled commands
words=[dict(w) for w in TM['words']]
merge={9:('Who','whoami:'),11:('P','pwd:'),13:('L','ls:'),15:('C','cd:')}
disp=[]
i=0
while i<len(words):
    w=words[i]
    if w['p'] in merge and w['w']==merge[w['p']][0]:
        grp=[x for x in words if x['p']==w['p']]
        disp.append({'w':merge[w['p']][1],'t0':grp[0]['t0'],'t1':grp[-1]['t1'],'p':w['p']}); i+=len(grp); continue
    if w['w']=='sys' and i+1<len(words) and words[i+1]['w']=='admin':
        disp.append({'w':'sysadmin','t0':w['t0'],'t1':words[i+1]['t1'],'p':w['p']}); i+=2; continue
    disp.append(w); i+=1
chunks=[]; cur=[]
for j,w in enumerate(disp):
    cur.append(w)
    nxt=disp[j+1] if j+1<len(disp) else None
    brk = nxt is None or nxt['p']!=w['p'] and (w['w'][-1] in '.?:,' or len(cur)>=2) or len(cur)>=4 or w['w'][-1] in ',.?'and len(cur)>=2
    if w['p'] in (10,12,14,16) and nxt and nxt['p']==w['p']: brk=False
    if brk: chunks.append(cur); cur=[]
for j,c in enumerate(chunks):
    c0=c[0]['t0']; c1=chunks[j+1][0]['t0'] if j+1<len(chunks) else END+1
    for w in c: w['c0']=c0; w['c1']=c1
CF=font('black',78)
def captions(fr8,t):
    ch=None
    for c in chunks:
        if c[0]['c0']-0.05<=t<c[0]['c1']: ch=c
    if ch is None: return fr8
    im=Image.fromarray(fr8[:,:,::-1]); d=ImageDraw.Draw(im)
    toks=[w['w'] for w in ch]; widths=[CF.getlength(x) for x in toks]; sp=CF.getlength(' ')
    lines=[[]]; lw=0
    for k,wd in enumerate(widths):
        if lw+wd>960 and lines[-1]: lines.append([]); lw=0
        lines[-1].append(k); lw+=wd+sp
    pop=back((t-ch[0]['c0']+0.05)/0.18)
    y0=1205-(len(lines)-1)*48
    for li,ln in enumerate(lines):
        tw=sum(widths[k] for k in ln)+sp*(len(ln)-1); x=(W-tw)/2; y=y0+li*96
        for k in ln:
            w=ch[k]; active=(w['t0'] if k else w['t0']-0.05)<=t<(ch[k+1]['t0'] if k+1<len(ch) else w['t1']+0.25)
            f=CF
            if active:
                d.text((x+widths[k]/2,y),toks[k],font=f,fill=GOLD,anchor='mm',stroke_width=5,stroke_fill=INK)
            else:
                d.text((x+widths[k]/2,y),toks[k],font=f,fill=INK,anchor='mm')
            x+=widths[k]+sp
    return np.array(im)[:,:,::-1].copy()
# penguin
raw=subprocess.run(['ffmpeg','-v','error','-i','ep2.aiff','-f','s16le','-ac','1','-ar','24000','-'],capture_output=True).stdout
aud=np.frombuffer(raw,np.int16).astype(np.float32); hop=24000//FPS
rms=np.array([np.sqrt(np.mean(aud[i*hop:(i+1)*hop]**2)) if i*hop<len(aud) else 0 for i in range(NFR+2)])
ref=np.percentile(rms[rms>0],90); rr=rms/ref; LV=np.where(rr<0.12,0,np.where(rr<0.5,1,2))
for i in range(1,len(LV)-1):
    if LV[i-1]==LV[i+1]!=LV[i]: LV[i]=LV[i-1]
PEN={}
def pen(key):
    if key not in PEN:
        im=cv2.imread(f'a/pen_{key}.png',-1).astype(np.float32); PEN[key]=(im[:,:,:3],im[:,:,3:]/255.0)
    return PEN[key]
def typing(t):
    for k,(txt,a,b,ent,out,ol) in TYPED.items():
        if a<=t<=ent+0.05: return True
    return False
def pen_state(t):
    eyes='o'; lf=0; rf=0
    if t%3.1<0.11 and 0.5<t<END-0.5: eyes='b'
    for a in (0.0,P[1][0],P[2][0]):
        if a<=t<a+0.35 and t>0.05: eyes='w'
    if P[5][0]-0.05<=t<P[5][0]+0.7: eyes='w'; rf=70
    if P[18][0]-0.05<=t<P[19][0]-0.1: eyes='w'
    if COUNT[0]<=t<COUNT[1]+0.3: eyes='w'
    if P[20][0]-0.1<=t<P[22][0]-0.15: eyes='t'
    if P[17][0]+0.2<=t<P[17][0]+2.4: rf=70
    if P[22][0]<=t<P[23][0]: rf=70 if t<P[22][0]+1.6 else 25
    if typing(t): lf,rf=(25,0) if int(t*10)%2==0 else (0,25)
    if t>=END-0.25: eyes,lf,rf='o',0,0
    return eyes,lf,rf
PH_P=560; PENX=(W-cv2.imread('a/pen_0o_0_0.png',-1).shape[1])//2; PENY=H-PH_P-8
BOBP=END/20
def frame(t):
    fr=BASE.copy()
    pan=draw_scene(t).astype(np.float32)
    roi=fr[PY:PY+PH,PX:PX+PW]; roi[:]=roi*(1-MASK)+pan*MASK
    fi=min(int(round(t*FPS)),len(LV)-1); m=int(LV[fi])
    e,lf,rf=pen_state(t)
    bob=6*math.sin(2*math.pi*t/BOBP)
    rgb,al=pen(f'{m}{e}_{lf}_{rf}')
    h,w=al.shape[:2]; y=int(PENY+bob); r=fr[y:y+h,PENX:PENX+w]; r[:]=r*(1-al)+rgb*al
    fr8=np.clip(fr,0,255).astype(np.uint8)
    return captions(fr8,t)
F0=None
def final_frame(i):
    global F0
    t=i/FPS; f=frame(t)
    lo=END-0.25
    if t>lo:
        if F0 is None: F0=frame(0.0).astype(np.float32)
        a=ease((t-lo)/0.25); f=np.clip(f*(1-a)+F0*a,0,255).astype(np.uint8)
    return f
if __name__=='__main__':
    if sys.argv[1]=='stills':
        for t in map(float,sys.argv[2:]): cv2.imwrite(f'out/s_{t:05.2f}.jpg',final_frame(int(round(t*FPS))),[cv2.IMWRITE_JPEG_QUALITY,88])
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]); tmp=f'out/part_{a:05d}.tmp.mp4'
        p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
            '-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
        for i in range(a,b): p.stdin.write(final_frame(i).tobytes())
        p.stdin.close()
        if p.wait()==0: os.replace(tmp,f'out/part_{a:05d}.mp4')

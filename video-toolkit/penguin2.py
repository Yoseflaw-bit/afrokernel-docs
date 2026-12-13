import subprocess, re, itertools, os
src=open('afrokernel-logo.svg').read()
afro=re.search(r'<!-- afro.*?</g>\s*<g fill="none".*?</g>',src,re.S).group(0)
def svg(mouth,eyes,lf,rf):
    if mouth==0: beak='<path d="M239 276 h34 l-17 23 z" fill="#E5B80B" stroke="#B88A00" stroke-width="3" stroke-linejoin="round"/>'
    else:
        o=[0,8,16][mouth]
        beak=(f'<ellipse cx="256" cy="{285+o/2}" rx="13" ry="{4+o/2}" fill="#6B1F1F"/>'
              f'<path d="M244 {284+o} h24 l-12 11 z" fill="#E5B80B" stroke="#B88A00" stroke-width="3" stroke-linejoin="round"/>'
              f'<path d="M239 276 h34 l-17 13 z" fill="#E5B80B" stroke="#B88A00" stroke-width="3" stroke-linejoin="round"/>')
    pup=lambda r,dy=0:(f'<circle cx="230" cy="{254+dy}" r="{r}" fill="#141414"/><circle cx="282" cy="{254+dy}" r="{r}" fill="#141414"/>'
                       f'<circle cx="{230+r*0.32}" cy="{254+dy-r*0.36}" r="{max(2,r*0.34)}" fill="#fff"/><circle cx="{282+r*0.32}" cy="{254+dy-r*0.36}" r="{max(2,r*0.34)}" fill="#fff"/>')
    if eyes=='b': E='<g stroke="#141414" stroke-width="5" fill="none" stroke-linecap="round"><path d="M219 255 q11 7 22 0"/><path d="M271 255 q11 7 22 0"/></g>'
    elif eyes=='w': E=pup(8)+'<g stroke="#141414" stroke-width="5" fill="none" stroke-linecap="round"><path d="M208 222 q16 -10 32 -2"/><path d="M272 220 q16 -8 32 2"/></g>'
    elif eyes=='t': E=pup(10,5)+'<path d="M196 252 a34 30 0 0 1 68 0 z" fill="#141414"/><path d="M248 252 a34 30 0 0 1 68 0 z" fill="#141414"/>'
    else: E=pup(11)
    face_r=47 if eyes=='w' else 44
    L=f'<g transform="rotate({lf} 172 300)"><ellipse cx="160" cy="356" rx="30" ry="78" transform="rotate(14 160 356)" fill="#141414"/></g>'
    R=f'<g transform="rotate({-rf} 340 300)"><ellipse cx="352" cy="356" rx="30" ry="78" transform="rotate(-14 352 356)" fill="#141414"/></g>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 0 472 492"><g transform="translate(256 266) scale(0.88) translate(-256 -256)">
{L}{R}<ellipse cx="256" cy="334" rx="106" ry="136" fill="#141414"/>{afro}
<ellipse cx="256" cy="262" rx="82" ry="62" fill="#141414"/>
<g fill="#FFFFFF"><circle cx="224" cy="254" r="{face_r}"/><circle cx="288" cy="254" r="{face_r}"/><ellipse cx="256" cy="286" rx="62" ry="40"/></g>
{E}<ellipse cx="256" cy="368" rx="72" ry="88" fill="#FFFFFF"/>
<g fill="none" stroke="#C99A06" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><polyline points="221,340 245,362 221,384"/><line x1="257" y1="386" x2="292" y2="386"/></g>
{beak}<g fill="#E5B80B" stroke="#B88A00" stroke-width="3"><ellipse cx="220" cy="466" rx="30" ry="12"/><ellipse cx="292" cy="466" rx="30" ry="12"/></g></g></svg>'''
for m,e,lf,rf in itertools.product(range(3),'obwt',(0,25),(0,25,70)):
    p=f'a/pen_{m}{e}_{lf}_{rf}.png'
    open('/tmp/p.svg','w').write(svg(m,e,lf,rf)); subprocess.run(['rsvg-convert','/tmp/p.svg','-h','560','-o',p],check=True)
print('ok')

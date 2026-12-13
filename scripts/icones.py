from PIL import Image, ImageDraw
import sys
out=sys.argv[1]
for taille in (192,512):
    im=Image.new("RGB",(taille,taille),"#14532d"); d=ImageDraw.Draw(im); u=taille/16
    # caisse stylisée : écran + corps + tiroir
    d.rounded_rectangle([4*u,3*u,12*u,7*u],radius=u*.6,fill="#dcfce7")
    d.rectangle([7.4*u,7*u,8.6*u,8.5*u],fill="#dcfce7")
    d.rounded_rectangle([2.5*u,8.5*u,13.5*u,13*u],radius=u*.8,fill="#ffffff")
    for i in range(3):
        for j in range(2):
            d.rounded_rectangle([(4+i*2.4)*u,(9.3+j*1.6)*u,(5.6+i*2.4)*u,(10.4+j*1.6)*u],radius=u*.2,fill="#166534")
    im.save(f"{out}/icone-{taille}.png")

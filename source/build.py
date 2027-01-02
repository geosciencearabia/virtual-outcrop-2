"""Puts styles, icons, script, fonts and pictures into one file: index.html"""
import base64,re,sys,pathlib

H=pathlib.Path(__file__).parent; PIC=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H/'pictures'; FON=H/'fonts'; OUT=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'index.html'
rd=lambda n:(H/n).read_text(encoding='utf8'); b64=lambda p:base64.b64encode(p.read_bytes()).decode()
BACK='<button type="button" class="view__back phone-only" data-action="close-view" aria-label="Back"><svg class="icon"><use href="#i-arrow-left"/></svg></button>'
def head(title, back=None, add=""):
    return f'''<header class="view__head view__head--ruled view__head--back">
        <div class="view__bar">
          <button type="button" class="back-link" data-action="close-view"><svg class="icon"><use href="#i-arrow-left"/></svg>{BACK_TO(back)}</button>
          <button type="button" class="round round--shade" data-action="close-view" aria-label="Close"><svg class="icon"><use href="#i-x"/></svg></button>
        </div>
        {BACK}
        <h2 class="view__title">{title}</h2>{add}
      </header>'''
ADD='\n        <button type="button" class="round round--outline round--add" data-open="save-bookmark" aria-label="Save a bookmark"><svg class="icon"><use href="#i-plus"/></svg></button>'
BACK_TO=lambda name: f"<span>{name}</span>" if name else '<span data-text="stop-name"></span>'
vis='''<div class="visibility" role="group" aria-label="Who can see it" aria-disabled="true"><span class="is-on">Private</span><span>Public</span></div>'''
s=rd('page.html')
s=s.replace('{{head:Bookmarks}}',head('Bookmarks',add=ADD)).replace('{{head:Save a bookmark}}',head('Save a bookmark','Bookmarks'))
s=re.sub(r'\{\{head:([^}]+)\}\}',lambda m:head(m[1]),s).replace('{{back}}',BACK)
s=s.replace('{{visibility}}',vis).replace('{{sprite}}',rd("icons.svg")).replace('{{avatar}}','data:image/png;base64,'+b64(PIC/'avatar.png'))
s=s.replace('{{styles}}',rd('styles.css').rstrip()).replace('{{script}}',rd('app.js').rstrip())
fonts=[('IBM Plex Sans',400,'IBMPlexSans-Regular'),('IBM Plex Sans',500,'IBMPlexSans-Medium'),('IBM Plex Sans',600,'IBMPlexSans-SemiBold'),('IBM Plex Sans',700,'IBMPlexSans-Bold'),('IBM Plex Mono',400,'IBMPlexMono-Regular'),('IBM Plex Mono',700,'IBMPlexMono-Bold')]
pics={'home':'home','map (desktop)':'map-wide','map (phone)':'map-tall','Al Ahsa, satellite':'al-ahsa-map','Reference location, satellite':'reference-map','Al Ahsa (desktop)':'al-ahsa-wide','Al Ahsa (phone)':'al-ahsa-tall','CPG Bridge':'cpg-bridge-tall','Rus Formation':'rus-formation-wide'}
e='// Fonts: [family, weight, file]\nconst FONTS = [\n'+''.join(f'  ["{f}", {w}, "{b64(FON/(n+"-Latin1.woff2"))}"],\n' for f,w,n in fonts)+'];\n'
e+='// Pictures, JPEG\nconst PICTURES = {\n'+''.join(f'  "{n}": "{b64(PIC/(n+".jpg"))}",\n' for n in pics.values())+'};\n'
e+=r'''document.head.insertAdjacentHTML("beforeend", `<style id="embedded">
${FONTS.map(([family, weight, file]) => `@font-face { font-family: "${family}"; font-weight: ${weight}; font-display: block; src: url(data:font/woff2;base64,${file}) format("woff2"); }`).join("\n")}
${Object.entries({
  ".home__picture": "home",
  '[data-picture="map"] .picture': "map-wide",
  '[data-picture="al-ahsa-map"] .picture': "al-ahsa-map",
  '[data-picture="reference-map"] .picture': "reference-map",
  '[data-picture="al-ahsa"] .picture': "al-ahsa-wide",
  '[data-picture="cpg-bridge"] .picture': "cpg-bridge-tall",
  '[data-picture="rus-formation"] .picture': "rus-formation-wide",
}).map(([selector, name]) => `${selector} { background-image: url(data:image/jpeg;base64,${PICTURES[name]}); }`).join("\n")}
@media (max-width: 767.98px) {
${Object.entries({
  '[data-picture="map"] .picture': "map-tall",
  '[data-picture="al-ahsa"] .picture': "al-ahsa-tall",
}).map(([selector, name]) => `${selector} { background-image: url(data:image/jpeg;base64,${PICTURES[name]}); }`).join("\n")}
}
</style>`);'''
s=s.replace('{{embedded}}',e); assert '{{' not in s,re.findall(r'\{\{.{0,30}',s)
OUT.write_text(s,encoding='utf8'); print(OUT,round(len(s.encode())/1e6,2),'MB')

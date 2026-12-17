import{_ as V,a as D,b as U,c as W,d as q,e as Q,f as B,g as M}from"./profile-DSOXnL9n.js";const Z=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Tokyo, Japan
occupation			- Sculptor
notes				- Third of nine test subjects. Send help.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
soundcloud				- https://soundcloud.com/placeholder3
bandcamp				- https://bandcamp.com/placeholder3
x				- https://x.com/placeholder3

[SITE SETTINGS]
colour				- #e9c46a
account			- 7TIpVXk2GjUl6W6cf9jpgmXnSht1
`,H=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Rotterdam, Netherlands
occupation			- Producer
notes				- Opens the site in dark mode via deep link - try /artists/placeholder-4.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
instagram				- https://instagram.com/placeholder4
youtube				- https://youtube.com/@placeholder4
spotify				- https://spotify.com/placeholder4
tiktok				- https://tiktok.com/placeholder4

[SITE SETTINGS]
colour				- #2a9d8f
darkmode			- true
`,J=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Chicago, USA
occupation			- Tattooist
notes				- Longest serving placeholder on the roster.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
facebook				- https://facebook.com/placeholder5
instagram				- https://instagram.com/placeholder5
email				- mailto:placeholder5@corruptioncorp.net

[SITE SETTINGS]
colour				- #457b9d
`,X=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Naples, Italy
occupation			- Photographer
notes				- Allergic to real content.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
x				- https://x.com/placeholder6
soundcloud				- https://soundcloud.com/placeholder6
email				- mailto:placeholder6@corruptioncorp.net

[SITE SETTINGS]
colour				- #7b2cbf
`,Y=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Osaka, Japan
occupation			- Rapper
notes				- Five socials, zero songs.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
instagram				- https://instagram.com/placeholder7
tiktok				- https://tiktok.com/placeholder7
youtube				- https://youtube.com/@placeholder7
spotify				- https://spotify.com/placeholder7
bandcamp				- https://bandcamp.com/placeholder7

[SITE SETTINGS]
colour				- #d63384
`,K=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Manchester, England
occupation			- Painter
notes				- Also opens dark - /artists/placeholder-8.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
bandcamp				- https://bandcamp.com/placeholder8
soundcloud				- https://soundcloud.com/placeholder8
spotify				- https://spotify.com/placeholder8

[SITE SETTINGS]
colour				- #52b788
darkmode			- true
`,tt=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- Marseille, France
occupation			- Animator
notes				- The last placeholder. Replace me first.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
instagram				- https://instagram.com/placeholder9
x				- https://x.com/placeholder9
facebook				- https://facebook.com/placeholder9
email				- mailto:placeholder9@corruptioncorp.net

[SITE SETTINGS]
colour				- #ff6b35
`,et=`[ARTIST INFO]
artist name			- ?????
vertical profile picture	- profile.png
aliases				- ?????
residence			- London, England
occupation			- DJ
notes				- Placeholder profile - swap me for a real artist.
playlist_embed			- https://www.youtube.com/embed/videoseries?list=PLFgquLnL59akA2PflFpeQG9L01VFg90wS

[SOCIAL]
instagram				- https://instagram.com/placeholder1
x				- https://x.com/placeholder1
youtube				- https://youtube.com/@placeholder1

[SITE SETTINGS]
colour				- #e63946
`,F={instagram:"/socials/instagram.svg",x:"/socials/x.svg",twitter:"/socials/x.svg",youtube:"/socials/youtube.svg",tiktok:"/socials/tiktok.svg",spotify:"/socials/spotify.svg",soundcloud:"/socials/soundcloud.svg",facebook:"/socials/facebook.svg",bandcamp:"/socials/bandcamp.svg",email:"/socials/email.svg"},ot=Object.assign({"/data/artists/Placeholder 3/id.txt":Z,"/data/artists/Placeholder 4/id.txt":H,"/data/artists/Placeholder 5/id.txt":J,"/data/artists/Placeholder 6/id.txt":X,"/data/artists/Placeholder 7/id.txt":Y,"/data/artists/Placeholder 8/id.txt":K,"/data/artists/Placeholder 9/id.txt":tt,"/data/artists/the guy/id.txt":et}),C=Object.assign({"/data/artists/Placeholder 3/profile.png":M,"/data/artists/Placeholder 4/profile.png":B,"/data/artists/Placeholder 5/profile.png":Q,"/data/artists/Placeholder 6/profile.png":q,"/data/artists/Placeholder 7/profile.png":W,"/data/artists/Placeholder 8/profile.png":U,"/data/artists/Placeholder 9/profile.png":D,"/data/artists/the guy/profile.png":V}),nt=new Set(["","-","*url*","*directory*","*hexcode*","*hex*"]),rt=e=>{const t=(e??"").trim();return nt.has(t.toLowerCase())?"":t};function at(e){const t={},o={},n=[],s={};let i="";for(const c of e.split(/\r?\n/)){const r=c.trim();if(!r||r.startsWith("//"))continue;if(r.startsWith("[")&&r.endsWith("]")){i=r.slice(1,-1).trim().toUpperCase();continue}const l=r.indexOf("-");if(l===-1)continue;const u=r.slice(0,l).trim().toLowerCase(),a=rt(r.slice(l+1));if(i==="SOCIAL")if(u.endsWith("_image")){const p=u.slice(0,-6).trim();(o[p]??(o[p]=P(o,n,p))).iconPath=a}else(o[u]??(o[u]=P(o,n,u))).url=a;else i==="SITE SETTINGS"||i==="SHADER"||i==="TRITONE SHADER"?s[u]=a:t[u]=a}return{info:t,socialMap:o,socialOrder:n,settings:s}}function P(e,t,o){return t.includes(o)||t.push(o),e[o]={url:"",iconPath:""}}function st(e){const t=Object.entries(C).filter(([s])=>s.startsWith(e+"/")),o=new Map,n=new Map;for(const[s,i]of t){const c=s.slice(e.length+1).toLowerCase();o.set(c,i),n.set(c.split("/").pop(),i)}return s=>{if(!s)return"";const i=s.replace(/^\.?\//,"").toLowerCase();return o.get(i)||n.get(i.split("/").pop())||""}}const it=/^(black|dark|invert|inverted|true|yes|on)$/i,g=e=>it.test((e||"").toString().trim())?"black":"",R=/^(black)?$/,_=e=>{const t=/^\s*(\d{1,3})\s*%?\s*$/.exec((e??"").toString()),o=t?+t[1]:100;return o<100?String(o):""},I=/^([0-9]|[1-9][0-9])?$/,lt=e=>e&&I.test(e)?+e/100:1,S=e=>{const t=/^\s*(\d{1,3})\s*°?\s*$/.exec((e??"").toString());return t&&+t[1]<360?String(+t[1]):""},A=/^([0-9]|[1-9][0-9]|[12][0-9][0-9]|3[0-5][0-9])?$/,ct=e=>e&&A.test(e)?+e:null;function ut(e,t){const o=e.split("/").pop(),n=st(e),{info:s,socialMap:i,socialOrder:c,settings:r}=at(t),l=r.darkmode||r["dark mode"]||"",u=l?/^(true|1|yes|on|dark)$/i.test(l):null,a=c.map(d=>({name:d,url:i[d].url,icon:n(i[d].iconPath)||F[d]||""})).filter(d=>d.url||d.icon),p=Object.entries(C).filter(([d])=>d.startsWith(e+"/moodboard/")).sort(([d],[w])=>d.localeCompare(w)),z=p.map(([,d])=>d),j=p.map(([d,w])=>({ref:"f:"+d.slice(e.length+11),src:w})),m={name:s["artist name"]||o,aliases:s.aliases||"",residence:s.residence||"",occupation:s.occupation||"",notes:s.notes||"",colour:r.colour||r.color||r.colour1||"",background:g(r.background),bgsaturation:_(r["background saturation"]),bghue:S(r["background hue"]),playlist:s.playlist_embed||""};return{folder:o,slug:o.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),name:m.name,profile:n(s["vertical profile picture"]),banner:n(s.banner),fields:b(m),playlist:m.playlist,socials:a,shaderColour:m.colour,darkMode:u,moodboard:z,moodItems:j,attrs:m}}const k=["name","aliases","residence","occupation","notes","colour","background","bgsaturation","bghue","playlist"],pt=e=>(e||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");function dt(e,t={}){const o={};for(const n of k)o[n]=typeof t[n]=="string"?t[n]:"";return o.name||(o.name=e),o.background=g(o.background),o.bgsaturation=_(o.bgsaturation),o.bghue=S(o.bghue),{folder:e,slug:e,added:!0,name:o.name,profile:typeof t.profileImage=="string"?t.profileImage:"",banner:"",fields:b(o),playlist:o.playlist,socials:[],shaderColour:o.colour,darkMode:null,moodboard:Array.isArray(t.moodboard)?t.moodboard:[],attrs:o}}const N=[["ALIASES","aliases"],["LOCATION","residence"],["NOTES","notes"]],L={aliases:24,residence:24,notes:56},mt=[1864,616];function b(e){return N.map(([t,o])=>[t,ft(e[o],L[o])])}const ft=(e,t)=>{const o=(e||"").trim();return t&&o.length>t?o.slice(0,t-1).trimEnd()+"…":o};function bt(e,t){if(!e||!t)return e;const o=e.attrs||{},n={};for(const c of Object.keys(o))n[c]=typeof t[c]=="string"?t[c].trim():o[c];n.background=g(n.background),n.bgsaturation=_(n.bgsaturation),n.bghue=S(n.bghue);const s=typeof t.profileImage=="string"&&t.profileImage?t.profileImage:e.profile,i=Array.isArray(t.moodboard)&&t.moodboard.length?t.moodboard:e.moodboard;return{...e,attrs:n,name:n.name||e.name,fields:b(n),shaderColour:n.colour||e.shaderColour,playlist:n.playlist,profile:s,moodboard:i}}const h=k,f={name:60,occupation:60,...L},v=/^#[0-9a-fA-F]{6}$/,x=/^https:\/\/www\.youtube(-nocookie)?\.com\/embed\/(videoseries\?list=[A-Za-z0-9_-]{10,64}|[A-Za-z0-9_-]{11})$/;function E(e){const t=(e||"").trim();if(!t)return"";if(x.test(t))return t;let o;try{o=new URL(/^https?:\/\//i.test(t)?t:"https://"+t)}catch{return null}const n=o.hostname.replace(/^(www|m|music)\./,""),s=o.searchParams.get("list"),i=s&&/^[A-Za-z0-9_-]{10,64}$/.test(s);if(n==="youtube.com"||n==="youtube-nocookie.com"){if(i)return`https://www.youtube.com/embed/videoseries?list=${s}`;const c=o.searchParams.get("v")||(o.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/)||[])[1];if(c&&/^[A-Za-z0-9_-]{11}$/.test(c))return`https://www.youtube.com/embed/${c}`}else if(n==="youtu.be"){if(i)return`https://www.youtube.com/embed/videoseries?list=${s}`;const c=o.pathname.slice(1);if(/^[A-Za-z0-9_-]{11}$/.test(c))return`https://www.youtube.com/embed/${c}`}return null}function y(e){const t=(e||"").trim();if(!t)return null;if(/^mailto:[^\s@]+@[^\s@]+$/i.test(t))return t;if(/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(t))return"mailto:"+t;const o=/^[a-z][a-z0-9+.-]*:/i.test(t)?t:"https://"+t.replace(/^\/+/,"");try{const n=new URL(o);if((n.protocol==="https:"||n.protocol==="http:")&&n.hostname.includes(".")&&!/\s/.test(o))return o}catch{}return null}const O=e=>(e||"").toString().trim().toLowerCase().replace(/[^a-z0-9 ._-]/g,"").slice(0,24);function $(e,t){const o=(e.socials||[]).find(n=>n.name===t);return o&&o.icon||F[t]||""}function ht(e,t,o={}){if(!e||!t)return e;const n={...e.attrs};for(const a of h){if(typeof t[a]!="string")continue;const p=t[a].trim().slice(0,f[a]||300);a==="colour"&&!v.test(p)||a==="background"&&!R.test(p)||a==="bgsaturation"&&!I.test(p)||a==="bghue"&&!A.test(p)||a==="playlist"&&p&&!x.test(p)||a==="name"&&!p||(n[a]=p)}const s=Array.isArray(t.socials)?t.socials.slice(0,12).map(a=>({name:O(a==null?void 0:a.name),url:y(a==null?void 0:a.url)})).filter(a=>a.name&&a.url).map(a=>({...a,icon:$(e,a.name)})):e.socials,i=a=>typeof a=="string"&&o[a]||"",c=i(t.profile)||e.profile,r=t.banner===""?"":i(t.banner)||e.banner,l=new Map((e.moodItems||[]).map(a=>[a.ref,a.src])),u=Array.isArray(t.moodboard)?t.moodboard.slice(0,40).map(a=>({ref:a,src:typeof a=="string"&&a.startsWith("u:")?i(a.slice(2)):l.get(a)})).filter(a=>a.src):e.moodItems||[];return{...e,attrs:n,name:n.name||e.name,fields:b(n),shaderColour:n.colour||e.shaderColour,playlist:n.playlist,socials:s,profile:c,banner:r,moodItems:u,moodboard:u.map(a=>a.src),editRefs:{profile:i(t.profile)?t.profile:null,banner:t.banner===""?"":i(t.banner)?t.banner:null}}}function gt(e){const t=e.editRefs||{};return{...Object.fromEntries(h.map(o=>{var n;return[o,((n=e.attrs)==null?void 0:n[o])||""]})),socials:(e.socials||[]).filter(o=>o.url).map(o=>({name:o.name,url:o.url})),profile:{id:t.profile||null,src:e.profile||""},banner:e.banner?{id:t.banner||null,src:e.banner}:null,moodboard:(e.moodItems||[]).map(o=>({ref:o.ref,src:o.src}))}}function _t(e,t){const o={...e.attrs};for(const s of h)o[s]=t[s];const n=v.test(t.colour)?t.colour:e.shaderColour;return{...e,attrs:o,name:t.name.trim()||e.name,fields:b(o),shaderColour:n,playlist:E(t.playlist)||"",socials:t.socials.map(s=>({name:O(s.name),url:y(s.url)})).filter(s=>s.name&&s.url).map(s=>({...s,icon:$(e,s.name)})),profile:t.profile.src||e.profile,banner:t.banner?t.banner.src:"",moodItems:t.moodboard,moodboard:t.moodboard.map(s=>s.src)}}function St(e,t){const o={};for(const r of h){let l=(t[r]||"").trim();if(r==="name"&&!l)return{error:"Your page needs a name."};if(f[r]&&l.length>f[r])return{error:`${r} is over ${f[r]} characters.`};if(r==="colour"&&!v.test(l))return{error:"The colour must be a hex code like #e63946."};if(r==="background"&&!R.test(l))return{error:"The background must be black or white."};if(r==="bgsaturation"&&!I.test(l))return{error:"The background saturation must be 0–100%."};if(r==="bghue"&&!A.test(l))return{error:"The background hue must be 0–359°."};if(r==="playlist"&&(l=E(l),l===null))return{error:"The playlist must be a YouTube playlist or video link."};l!==(e.attrs[r]||"")&&(o[r]=l)}const n=[];for(const r of t.socials){const l=O(r.name);if(!(r.url||"").trim())continue;const u=y(r.url);if(!l)return{error:"Every social link needs a name."};if(!u)return{error:`The ${l} link isn't a web address.`};n.push({name:l,url:u})}const s=(r,l)=>JSON.stringify(r)===JSON.stringify(l),i=(e.socials||[]).filter(r=>r.url).map(r=>({name:r.name,url:r.url}));s(n,i)||(o.socials=n),t.profile.id&&(o.profile=t.profile.id),t.banner?t.banner.id&&(o.banner=t.banner.id):e.banner&&(o.banner="");const c=t.moodboard.map(r=>r.ref);return s(c,(e.moodItems||[]).map(r=>r.ref))||(o.moodboard=c),{patch:o}}const T={};for(const[e,t]of Object.entries(ot)){const o=e.replace(/\/id\.txt$/,""),n=ut(o,t);T[n.folder]=n}const yt=e=>T[e]||null,G=e=>e.folder.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),Tt=e=>Object.values(T).find(t=>G(t)===e)||null,It=Object.freeze(Object.defineProperty({__proto__:null,ARTISTS:T,ARTIST_ATTR_KEYS:k,ARTIST_INFO_ROWS:N,BANNER_SIZE:mt,EDIT_CAPS:f,EDIT_TEXT_KEYS:h,ID_TEXT_CAPS:L,applyArtistEdits:ht,applyArtistOverride:bt,artistForSlug:Tt,artistSlug:G,bgSetting:g,buildAddedArtist:dt,diffEdits:St,draftRecord:_t,editorState:gt,getArtist:yt,hueAmount:ct,hueSetting:S,satAmount:lt,satSetting:_,slugify:pt,toSocialHref:y,toYouTubeEmbed:E},Symbol.toStringTag,{value:"Module"}));export{mt as B,f as E,F as G,y as a,St as b,bt as c,_t as d,gt as e,ht as f,yt as g,ct as h,It as i,lt as s,E as t};

import fs from 'node:fs';
import path from 'node:path';
const production=process.env.VERCEL_ENV==='production';
const vercelHost=process.env.VERCEL_PROJECT_PRODUCTION_URL||'';
const raw=process.env.SITE_URL||(vercelHost?'https://'+vercelHost:'');
let origin='';
if(raw){const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||u.port||! /^[a-z0-9.-]+$/i.test(u.hostname))throw Error('SITE_URL must be an HTTPS origin without path');origin=u.origin;}
const contact=process.env.OPERATOR_EMAIL||'';
if(contact&&!/^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(contact))throw Error('Invalid OPERATOR_EMAIL');
const token=process.env.GOOGLE_SITE_VERIFICATION||'';
if(token&&!/^[A-Za-z0-9_-]{1,200}$/.test(token))throw Error('Invalid verification token');
const indexable=production&&process.env.SITE_INDEXABLE==='1';
if(indexable&&(!origin||!contact))throw Error('Indexable production requires SITE_URL (or Vercel production URL) and OPERATOR_EMAIL');
const analytics=production&&process.env.ANALYTICS_ENABLED==='1';
if(analytics&&!contact)throw Error('Analytics requires OPERATOR_EMAIL');
const esc=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll("'",'&#39;');
const pages={'index.html':'/','calculator.html':'/calculator','guide.html':'/guide','privacy.html':'/privacy'};
fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('public','dist',{recursive:true});
for(const [file,route] of Object.entries(pages)){
 let html=fs.readFileSync(path.join('dist',file),'utf8');
 let seo=`<meta name="robots" content="${indexable?'index,follow':'noindex,nofollow'}"><meta name="devreadiness-analytics" content="${analytics?'enabled':'disabled'}">`;
 if(origin)seo+=`<link rel="canonical" href="${esc(origin+route)}"><meta property="og:url" content="${esc(origin+route)}">`;
 if(token&&production)seo+=`<meta name="google-site-verification" content="${esc(token)}">`;
 html=html.replace('<!--SEO-->',seo).replace(/<!--CONTACT-->.*?<!--\/CONTACT-->/s,contact?`Contact: <a href="mailto:${esc(contact)}">${esc(contact)}</a>.`:'Operator contact not yet configured. This is a review build.');
 fs.writeFileSync(path.join('dist',file),html);
}
// Allow crawling even during review, so crawlers can see the noindex directive.
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(indexable?`Sitemap: ${origin}/sitemap.xml\n`:''));
if(indexable)fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.values(pages).map(r=>`<url><loc>${origin+r}</loc></url>`).join('\n')+'\n</urlset>\n');
console.log(`Build OK: production=${production}, indexable=${indexable}, analytics=${analytics}, canonical=${origin||'(none)'}`);

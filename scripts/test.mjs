import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const clean={...process.env,VERCEL_ENV:'preview',SITE_URL:'https://example.vercel.app',VERCEL_PROJECT_PRODUCTION_URL:'',OPERATOR_EMAIL:'',SITE_INDEXABLE:'1',ANALYTICS_ENABLED:'0',GOOGLE_SITE_VERIFICATION:''};
function build(env){execFileSync(process.execPath,['scripts/build.mjs'],{env:{...clean,...env},stdio:'inherit'});}
function page(f){return fs.readFileSync('dist/'+f,'utf8');}
build({});assert.match(page('index.html'),/noindex,nofollow/);assert(!fs.existsSync('dist/sitemap.xml'));assert.match(page('calculator.html'),/devreadiness-analytics" content="disabled/);
build({VERCEL_ENV:'production',OPERATOR_EMAIL:'owner@example.com',ANALYTICS_ENABLED:'1'});assert.match(page('calculator.html'),/index,follow/);assert.match(page('calculator.html'),/https:\/\/example.vercel.app\/calculator/);assert.match(page('privacy.html'),/mailto:owner@example.com/);assert.match(page('sitemap.xml'),/https:\/\/example.vercel.app\/guide/);assert.match(page('index.html'),/devreadiness-analytics" content="enabled/);
assert.equal(page('app.js'),fs.readFileSync('public/app.js','utf8'));assert.equal(page('app.css'),fs.readFileSync('public/app.css','utf8'));
assert.throws(()=>build({VERCEL_ENV:'production',OPERATOR_EMAIL:''}));assert.throws(()=>build({SITE_URL:'http://bad.example'}));
build({SITE_URL:'',SITE_INDEXABLE:'0'});console.log('PASS: preview/production metadata, contact, sitemap, analytics configuration, invalid settings and calculator preservation.');

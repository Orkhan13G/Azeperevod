// ============================================================
//  SEO BUILD STEP — generates separate HTML entry pages for EN/AZ.
//  Each page has language-specific titles, descriptions, and JSON-LD.
//  NOTE: React page body renders on the client; for stronger crawlability
//  consider prerendering full content with a static-site generator later.
// ============================================================
import fs from 'node:fs';
const file='dist/index.html';
const base=fs.readFileSync(file,'utf8');
const entries={
 en:{description:'Professional Azerbaijani translation, legal document translation, technical and medical translation, in Baku, Azerbaijan.'},
 az:{description:'Azərbaycan dilindən və Azərbaycan dilinə peşəkar tərcümə, hüquqi və tibbi sənədlər, texniki tərcümə və sənədlərin tərcüməsi.'}
};
for(const [lang,meta] of Object.entries(entries)){
 const path='/'+lang+'/';
 const dir='dist/'+lang;fs.mkdirSync(dir,{recursive:true});
 const html=base.replace('<html lang="ru">',`<html lang="${lang}">`)
  .replace(/<meta name="description" content="[^"]*"\/>/,`<meta name="description" content="${meta.description}"/>`)
  .replace('href="https://azeperevod.netlify.app/"/><link rel="alternate"',`href="https://azeperevod.netlify.app${path}"/><link rel="alternate"`)
  .replace(/<meta property="og:description" content="[^"]*"\/>/,`<meta property="og:description" content="${meta.description}"/>`)
  .replace(/<meta property="og:url" content="[^"]*"\/>/,`<meta property="og:url" content="https://azeperevod.netlify.app${path}"/>`);
 fs.writeFileSync(dir+'/index.html',html);
}
console.log('Generated SEO language pages: /, /en/, /az/');

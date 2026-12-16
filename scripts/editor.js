import {zipSync, unzipSync, strToU8} from 'fflate';
import countries from '../src/countries.json';
import {translations} from '../src/i18n.js';
import edits from '../src/edits.json';

const el = id => document.getElementById(id);
function download(name, data) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data]));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function showFields() {
  const lang = el('lang').value;
  const fields = el('fields');
  fields.replaceChildren();
  const changes = edits[lang] ??= {};
  for (const [key, original] of Object.entries(translations[lang])) {
    if (typeof original !== 'string') continue;
    const label = document.createElement('label');
    label.textContent = key;
    const input = document.createElement('textarea');
    input.value = changes[key] ?? original;
    input.rows = Math.min(12, Math.ceil(input.value.length / 65) + 1);
    input.oninput = () => {
      if (input.value === original) delete changes[key];
      else changes[key] = input.value;
    };
    label.append(input);
    fields.append(label);
  }
}
showFields();
el('lang').onchange = showFields;
el('save').onclick = () => download('edits.json', JSON.stringify(edits,null,2));
const options = countries.map(c => new Option(c.labels.ru || c.name,c.code))
  .sort((a,b) => a.text.localeCompare(b.text,'ru'));
const rows = el('rows');
const status = el('status');
const exportButton = el('export');
el('files').onchange = async event => {
  const picker = event.target;
  picker.disabled = true;
  exportButton.disabled = true;
  rows.replaceChildren();
  status.textContent = 'Подготовка…';
  try {
    const files = [...picker.files];
    const images = [];
    for (const file of files) {
      if (/\.zip$/i.test(file.name)) {
        let size = 0;
        const entries = unzipSync(new Uint8Array(await file.arrayBuffer()), {filter(entry) {
          if (!/\.png$/i.test(entry.name) || /(^|\/)(__MACOSX|\._)/.test(entry.name)) return false;
          size += entry.originalSize;
          if (size > 256*1024*1024) throw Error('Слишком большой архив');
          return true;
        }});
        for (const bytes of Object.values(entries)) images.push(new Blob([bytes],{type:'image/png'}));
      } else images.push(file);
    }
    if (images.length < 15 || images.length > 18) throw Error('Нужно от 15 до 18 PNG. Найдено ' + images.length);
    for (const file of images) {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      const scale = Math.min(1,224/bitmap.width,168/bitmap.height);
      canvas.width = Math.max(1,Math.round(bitmap.width*scale));
      canvas.height = Math.max(1,Math.round(bitmap.height*scale));
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
      bitmap.close();
      const row = document.createElement('div');
      const img = new Image(100,75);
      // Fit the visible artwork, ignoring transparent padding around the flag.
      const {width:w,height:h} = canvas;
      const pixels = ctx.getImageData(0,0,w,h).data;
      let left=w, top=h, right=-1, bottom=-1;
      for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
        if (pixels[(y*w+x)*4+3] < 16) continue;
        left=Math.min(left,x); right=Math.max(right,x);
        top=Math.min(top,y); bottom=Math.max(bottom,y);
      }
      if (right < 0) throw Error('Пустое изображение');
      const fitted = document.createElement('canvas');
      fitted.width = right-left+1;
      fitted.height = bottom-top+1;
      fitted.getContext('2d').drawImage(canvas,-left,-top);
      img.src = fitted.toDataURL();
      const select = document.createElement('select');
      select.append(new Option('Выберите страну',''),...options.map(o=>o.cloneNode(true)));
      row.append(img,select);
      for (const direction of [-1,1]) {
        const button = document.createElement('button');
        button.textContent = direction < 0 ? '↑' : '↓';
        button.onclick = () => {
          if (direction < 0) row.previousElementSibling?.before(row);
          else row.nextElementSibling?.after(row);
        };
        row.append(button);
      }
      rows.append(row);
    }
    status.textContent = 'Проверьте все страны перед скачиванием.';
    exportButton.disabled = false;
  } catch (error) { status.textContent = error.message; }
  finally { picker.disabled = false; picker.value = ''; }
};
exportButton.onclick = () => {
  const files = {};
  const flags = [];
  for (const row of rows.children) {
    const code = row.querySelector('select').value;
    if (!code || flags.some(f=>f.code===code)) {
      status.textContent = 'Укажите разные страны для всех флагов.';
      row.querySelector('select').focus();
      return;
    }
    const src = '/assets/strip/' + code + '.png';
    files['public'+src] = Uint8Array.from(atob(row.querySelector('img').src.split(',')[1]), c=>c.charCodeAt(0));
    flags.push({code,src});
  }
  files['src/flags.json'] = strToU8(JSON.stringify(flags,null,2));
  download('flags.zip',zipSync(files,{level:0}));
};

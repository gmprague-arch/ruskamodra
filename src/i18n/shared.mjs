// Údaje, které se nepřekládají (stejné ve všech jazycích). Používají je novější překlady (SK, PL, HU, RU, ES, PT, JA).
export const breedStats = [
  ['2002', 148], ['2005', 144], ['2007', 114], ['2013', 168], ['2014', 167],
  ['2015', 182], ['2016', 212], ['2017', 219], ['2018', 268],
];
export const healthTests = ['FIV', 'FeLV', 'Streptococcus canis', 'Chlamydophila', 'Mycoplasma', 'Colorpoint C/C'];
export const idnesUrl = 'https://hobby.idnes.cz/ruska-modra-kocka-modre-kocici-plemeno-dh1-/hobby-mazlicci.aspx?c=A180124_105959_hobby-mazlicci_mce';
export const svsAdvice = 'https://www.svscr.cz/zdravi-zvirat/nakup-zvirat/doporuceni-pro-nakup-kocek-nejen-pres-internet/';
export const svsNine = 'https://www.svscr.cz/zdravi-zvirat/nakup-zvirat/devatero-rad-pro-nakup-kocek-pres-inzerat/';

// odkazy v článcích
export const ext = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
export const yt = (id, text) => ext(`https://youtu.be/${id}`, text);
export const igTag = (tag, text) => ext(`https://www.instagram.com/explore/tags/${tag}/`, `${text} #${tag}`);
// počty narozených koťat v ČR pro článek o plemeni
export const statsList = breedStats.map(([y, n]) => `${y} – ${n}`);

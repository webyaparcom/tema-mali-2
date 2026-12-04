var pagesettingjson = webmakerdata.pagesetting.data.find(
  function(item) { return item.modulestatus && item.modulestatus.page; },
);
var backhtml = "";
backhtml = `<li class="menu__item"><a class="menu__link" href="${wxLangInternalHref('')}">@home@</a></li>`;
if (pagesettingjson) {
  // Iterate over the relevant data to create HTML content
  for (var page of webmakerdata[pagesettingjson.path].data) {
    if (page.status == "play") {
      backhtml += `<li class="menu__item"><a class="menu__link" href="${wxLangInternalHref(page.path)}">${page.name[json.lang]}</a></li>`;
    }
  }
  // Replace the placeholder {{html}} with the generated backhtml content
  html = html.replace(new RegExp("{{html}}", "g"), backhtml);
}
/* storelinks / helplinks / aboutlinks / accountlinks: desing pipe listesi "Ad|url|Ad|url" */
function footer7BuildLinks(raw, lang) {
  var out = "";
  if (!raw) {
    return out;
  }
  var value = (raw != null && typeof raw === "object" && raw[lang] !== undefined) ? raw[lang] : raw;
  var parts = String(value).split("|");
  for (var fi = 0; fi + 1 < parts.length; fi += 2) {
    out += '<li><a href="' + (parts[fi + 1] || "#") + '">' + parts[fi] + "</a></li>";
  }
  return out;
}
html = html.replace(new RegExp("{{storelinks}}", "g"), footer7BuildLinks(json.desing.storelinks, json.lang));
html = html.replace(new RegExp("{{helplinks}}", "g"), footer7BuildLinks(json.desing.helplinks, json.lang));
html = html.replace(new RegExp("{{aboutlinks}}", "g"), footer7BuildLinks(json.desing.aboutlinks, json.lang));
html = html.replace(new RegExp("{{accountlinks}}", "g"), footer7BuildLinks(json.desing.accountlinks, json.lang));
html = html.replace(new RegExp("{{year}}", "g"), new Date().getFullYear());

var color = json.desing.color;
color = color.replace(new RegExp("#", "g"), "");
html = html.replace(new RegExp("#color#", "g"), color);

/* 3 Ara 2026 (kırık taraması #22, g-20261203-9dd0): sosyal ikonlar /img/y6fgl7/{facebook,instagram,twitter,linkedin}.png sabit yolundan
   geliyordu (modülün ilk kurulduğu sitenin örnek kimliği) — başka sitede bu klasör yok → 4 görsel 404; bağlantılar da hesap değil
   ağın ana sayfasıydı. Ortak sosyal üretici (wmSocialBar: desing.social → setting) satır içi SVG ikonla gerçek hesapları basar;
   hesap yoksa blok hiç çizilmez. CF dinamik render'da üretici yoksa (typeof) de blok düşer — kırık görsel bırakılmaz. */
html = html.replace(/<div class="modulex-footer-social-icons-inline">[\s\S]*?<\/div>/, function () {
  if (typeof wmSocialBar !== "function") return "";
  return wmSocialBar({ kap: "div", liste: "modulex-footer-social-icons-inline", baglanti: "modulex-footer-social-a modulex-footer-social-a--{ag}", aria: "@follow-us@" });
});
html = html.replace("</style>", "  .modulex-footer-social-icons-inline a { display: inline-grid; place-items: center; width: 36px; height: 36px; font-size: 22px; color: inherit; transition: color 0.2s; }\n  .modulex-footer-social-icons-inline a:hover { color: var(--mxe-cd9624, #cd9624); }\n</style>");

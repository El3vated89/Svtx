import fs from 'fs';

async function restore() {
  try {
    const url = "https://ais-pre-hery5tcqibczsei45ehkpb-401441949848.us-west2.run.app/servtrax-product-site/index.html";
    const res = await fetch(url);
    if (!res.ok) {
        // try alternative url
        const res2 = await fetch("https://ais-pre-hery5tcqibczsei45ehkpb-401441949848.us-west2.run.app/index.html");
        if(res2.ok) {
             const html = await res2.text();
             if(html.includes("hero-title")) {
                fs.writeFileSync("restored.html", html);
                return;
             }
        }
    }
    const html = await res.text();
    fs.writeFileSync("restored.html", html);
  } catch(e) {
    console.error(e);
  }
}
restore();

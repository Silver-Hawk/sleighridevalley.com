// Language help for sleighridevalley.com (English at /, Danish at /da/). Nothing leaves the browser: no location lookup,
// only the visitor's own choice, kept in localStorage on their device.
(() => {
	const KEY = "srv-lang";
	const me = document.currentScript;                              // (to find the site's images from any page depth)
	const here = document.documentElement.lang === "da" ? "da" : "en";
	const link = document.querySelector("[data-lang-link]");      // the top bar's link to this page in the other language
	if (!link) return;
	const other = here === "da" ? "en" : "da";
	let saved = null;
	try { saved = localStorage.getItem(KEY); } catch (e) {}
	const save = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
	link.addEventListener("click", () => save(other));

	// came back from somewhere else with a language picked before: go to that language's copy of this page
	let outside = true;
	try { outside = !document.referrer || new URL(document.referrer).origin !== location.origin; } catch (e) {}
	if (saved === other && outside) { location.replace(link.href + location.hash); return; }
	if (saved || here !== "en") return;

	// first visit on the English page: ask once, in English, English is the default (Esc / click outside keeps it)
	let logo = "";
	try { logo = new URL("../img/logo-600.png", me.src).href; } catch (e) {}
	const dlg = document.createElement("dialog");
	dlg.className = "lang-dlg";
	dlg.setAttribute("aria-labelledby", "lang-h");
	dlg.innerHTML =
		'<div class="lang-pop">' +
			'<div class="lang-top">' + (logo ? '<img src="' + logo + '" width="600" height="290" alt="Sleigh Ride Valley">' : "") +
				'<svg viewBox="0 0 480 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C50 6 90 10 130 20 S210 38 270 26 S370 4 420 14 S470 30 480 18 V40 H0 Z"/></svg></div>' +
			'<div class="lang-body">' +
				'<h2 id="lang-h" tabindex="-1" autofocus>Choose your language</h2>' +     // (focus on the title: no button looks picked)
				'<p lang="da">Vælg dit sprog</p>' +
				'<div class="lang-choices">' +
					'<button type="button" class="lang-choice" lang="en"><i class="flag flag-en" aria-hidden="true"></i><b>English</b></button>' +
					'<a class="lang-choice" lang="da" hreflang="da"><i class="flag flag-da" aria-hidden="true"></i><b>Dansk</b></a>' +
				'</div>' +
				'<span class="lang-note">You can change it any time at the top of the page.</span>' +
			'</div>' +
		'</div>';
	const da = dlg.querySelector("a.lang-choice");
	da.href = link.href;
	da.addEventListener("click", () => save("da"));
	dlg.querySelectorAll("button").forEach(b => b.addEventListener("click", () => dlg.close()));
	dlg.addEventListener("close", () => { if (!saved) save("en"); dlg.remove(); });
	dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
	document.body.appendChild(dlg);
	if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
})();

if (window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const l = new Lenis();
  requestAnimationFrame(function r(t) {
    l.raf(t);
    requestAnimationFrame(r);
  });
}
// Put your links here
const LINKS = { soundcloud: "https://soundcloud.com/suidd", instagram: "https://www.instagram.com/suidd__" };
const VIDEOS = []; // YouTube IDs, e.g. "abc123"
const $ = (i) => document.getElementById(i);
document.querySelectorAll("[data-l]").forEach(
  (b) =>
    (b.onclick = () => {
      const u = LINKS[b.dataset.l];
      u ? window.open(u, "_blank", "noopener") : (b.textContent = "Coming soon");
    }),
);
if (VIDEOS.length)
  $("vl").innerHTML = VIDEOS.map(
    (v) => `<a class="b" target="_blank" href="https://youtu.be/${v}">Watch video</a>`,
  ).join("");
function presskit(open) {
  $("pkm").hidden = !open;
  $("pk").setAttribute("aria-expanded", open);
}
$("pk").onclick = () => presskit($("pkm").hidden);
function show() {
  presskit(false);
  const v = ["videos", "photos"].includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
  ["home", "videos", "photos"].forEach((i) => ($(i).hidden = i !== v));
  $("back").hidden = v === "home";
  $("mixes").hidden = v !== "home";
  $("sub").textContent = v === "home" ? "" : v;
  scrollTo(0, 0);
}

onhashchange = show;
show();

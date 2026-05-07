document.getElementById("year").textContent = new Date().getFullYear();

const demoSites = [
  { name: "fencing-demo-site", description: "Demo website concept for a fencing business.", url: "" },
  { name: "salon-demo-site", description: "Demo website concept for a salon business.", url: "" }
];

const demoList = document.getElementById("demo-list");

if (demoList) {
  demoList.innerHTML = demoSites
    .map((site) => {
      const hasUrl = Boolean(site.url && site.url.trim());
      const href = hasUrl ? site.url : "#";
      const target = hasUrl ? ' target="_blank" rel="noopener noreferrer"' : "";
      const label = hasUrl ? "View Demo" : "View Demo (Coming Soon)";
      const extraClass = hasUrl ? "" : " btn-disabled";

      return `
        <article class="card">
          <h4>${site.name}</h4>
          <p>${site.description}</p>
          <a class="btn${extraClass}" href="${href}"${target}>${label}</a>
        </article>
      `;
    })
    .join("");
}

const revealTargets = document.querySelectorAll("section, .card");
revealTargets.forEach((element) => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((element) => revealObserver.observe(element));
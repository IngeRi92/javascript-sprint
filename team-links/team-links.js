function createLinks(teams) {
  const existing = document.getElementById("team-list-nav");
  if (existing) existing.remove();

  const ul = document.createElement("ul");
  ul.id = "team-list-nav";
  ul.className = "team-links";

  teams.forEach((team) => {
    const li = document.createElement("li");
    li.style.backgroundColor = team.primary;
    const a = document.createElement("a");
    a.href = team.url;
    a.textContent = team.name;
    a.style.color = team.secondary;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const span = document.createElement("span");
    span.textContent = "[copy]";
    span.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(team.url);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = team.url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
    });
    li.appendChild(a);
    li.appendChild(document.createTextNode(" "));
    li.appendChild(span);
    ul.appendChild(li);
  });

  document.body.appendChild(ul);
}
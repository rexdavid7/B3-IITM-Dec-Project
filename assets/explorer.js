"use strict";

const get = id => document.getElementById(id);
const list = get("questions"), panel = get("evidence");

function el(tag, text, style) {
  const element = document.createElement(tag);
  if (text != null) element.textContent = text;
  if (style) element.className = style;
  return element;
}

async function read(name) {
  const res = await fetch("NimbusDesk/" + name + ".json");
  if (!res.ok) throw new Error(name);
  return res.json();
}

function excerpt(text, phrases) {
  const p = el("p", null, "excerpt");
  // Preserve offsets when a reference phrase crosses a PDF line break.
  const flat = text.replace(/\s/g, " ").toLowerCase();
  const matches = phrases.map(s => [flat.indexOf(s.toLowerCase()), s.length]);
  let pos = 0;
  for (const [start, size] of matches.sort((a,b) => a[0]-b[0])) {
    if (start < pos) continue;
    p.append(text.slice(pos, start), el("mark", text.slice(start, start + size)));
    pos = start + size;
  }
  p.append(text.slice(pos));
  return p;
}

function passage(hit, rank, source, parent, phrases) {
  const section = el("section");
  const row = el("div", null, "row");
  const link = el("a", "PDF · Page " + hit.page + " ↗");
  link.href = "NimbusDesk/" + source.source_path + "#page=" + hit.page;
  link.target = "_blank";
  link.rel = "noopener";
  row.append(el("span", "Rank " + rank + "  ·  Cosine " + hit.score.toFixed(3), "eyebrow"), link);
  section.append(row, el("p", source.source_title + "  ·  v" + hit.document_version, "note"),
    el("h3", source.section), excerpt(hit.original_text.replace(source.section + "\n", ""), phrases));
  if (parent && parent.original_text !== hit.original_text) {
    const details = el("details");
    const pages = parent.page === parent.page_end ? "page " + parent.page : "pages " + parent.page + "–" + parent.page_end;
    details.append(el("summary", "Read full section · " + pages), excerpt(parent.original_text, phrases));
    section.append(details);
  }
  return section;
}

function guidance(results, clarify) {
  const section = el("section");
  section.append(el("h3", clarify ? "Which year, region and plan apply?" : "No approved procedure covers this request."),
    el("p", clarify ? "The first response target varies by agreement. Compare the two scoped questions below before giving a time." :
      "The available procedure covers E03 on SyncBridge v2.1. Ask for a guide matching both the error code and version before giving instructions."));
  for (const id of clarify ? ["Q3", "Q4"] : ["Q9"]) {
    const index = results.findIndex(row => row.question_id === id);
    const link = el("a", id + " · " + results[index].question);
    link.href = "#" + (index + 1);
    const line = el("p", null, "note");
    line.append(link);
    section.append(line);
  }
  return section;
}

async function start() {
  const [run, checks, chunks] = await Promise.all(
    ["retrieval_results", "sample_questions", "children"].map(read));
  const results = run.results;
  const sources = new Map(chunks.map(c => [c.chunk_id, c]));
  const passed = results.filter(r => r.passed).length;
  get("score").textContent = run.mode + "  ·  " + passed + " of " + results.length + " checks passed";

  function current() {
    const n = Number(location.hash.slice(1)) - 1;
    return Number.isInteger(n) && results[n] ? n : 0;
  }

  const buttons = results.map((r, i) => {
    const button = el("button");
    const scope = Object.values(checks[i].context);
    button.append(el("span", [r.question_id, ...scope.slice(1,3)].join(" · ")), r.question);
    button.addEventListener("click", () => {
      if (current() === i) show(true);
      else location.hash = String(i + 1);
    });
    list.append(button);
    return button;
  });

  const empty = el("p", "No matching question. Try P1, recovery or E03.", "note");
  empty.hidden = true;
  list.append(empty);
  get("filter").addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();
    buttons.forEach((button, i) => {
      const terms = [button.textContent, ...Object.values(checks[i].context)];
      button.hidden = !terms.join(" ").toLowerCase().includes(query);
    });
    empty.hidden = buttons.some(b => !b.hidden);
  });

  function show(moveFocus) {
    const i = current(), r = results[i], check = checks[i];
    buttons.forEach((button, index) => {
      if (i === index) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    if (!buttons[i].hidden) list.scrollTop = buttons[i].offsetTop - 4;
    const title = el("h2", r.question);
    title.id = "question";
    const tags = el("div", null, "tags");
    for (const value of Object.values(check.context)) {
      const label = {access_policy:"Account access", sla:"SLA", support_guide:"Support guide"}[value] || value;
      tags.append(el("span", label, "tag"));
    }
    const outcome = {evidence:"Ranked evidence", gap:"No exact match", clarify:"Clarification needed"};
    panel.replaceChildren(el("div", r.question_id + "   /   " + outcome[r.status], "eyebrow"), title, tags);
    if (!r.hits.length) panel.append(guidance(results, r.status === "clarify"));
    r.hits.forEach((hit, n) => {
      const parent = r.parents.find(p => p.parent_id === hit.parent_id);
      panel.append(passage(hit, n+1, sources.get(hit.chunk_id), parent, check.required_evidence));
    });
    if (moveFocus) {
      panel.focus({preventScroll:true});
      if (matchMedia("(max-width:760px)").matches || panel.getBoundingClientRect().top < 0)
        panel.scrollIntoView({block:"start"});
    }
  }
  window.addEventListener("hashchange", () => show(true));
  show(false);
}

start().catch(() => {
  get("score").textContent = "Results unavailable";
  panel.textContent = "Could not open the recorded run. Reload this page over HTTP or open the notebook.";
});

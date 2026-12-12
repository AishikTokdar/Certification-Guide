// Certification Guide Showcase Application
let state = {
  data: null,
  activeCertId: "aif-c01",
  activeFilter: "all",
  searchQuery: ""
};

document.addEventListener("DOMContentLoaded", async () => {
  initSearch();
  initFilters();
  initCloneButton();
  await loadCertifications();
});

function initCloneButton() {
  const cloneBtn = document.getElementById("btn-copy-clone");
  const cloneText = document.getElementById("clone-btn-text");
  if (!cloneBtn) return;

  cloneBtn.addEventListener("click", async () => {
    const cloneCmd = "git clone https://github.com/AishikTokdar/Certification-Guide.git";
    try {
      await navigator.clipboard.writeText(cloneCmd);
      cloneText.textContent = "Copied!";
      setTimeout(() => {
        cloneText.textContent = "git clone";
      }, 2000);
    } catch {
      prompt("Copy git command:", cloneCmd);
    }
  });
}

async function loadCertifications() {
  const container = document.getElementById("cert-grid");
  container.setAttribute("aria-busy", "true");
  container.textContent = "Loading certification tracks…";
  try {
    const res = await fetch("data/certifications.json");
    if (!res.ok) throw new Error(`Catalog request failed (${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data.certifications) || !data.certifications.length || !data.repo) {
      throw new Error("Invalid certification catalog");
    }
    state.data = data;
    renderStats();
    renderContributors();
    renderCards();
    renderActiveDetail();
  } catch (err) {
    console.error("Failed to load certification data:", err);
    container.innerHTML = '<div role="alert">Unable to load certification tracks. <button type="button" class="btn-repo" id="retry-load">Try again</button></div>';
    document.getElementById("retry-load").addEventListener("click", loadCertifications);
  } finally {
    container.setAttribute("aria-busy", "false");
  }
}

function renderStats() {
  const certs = state.data.certifications;
  const totalCerts = certs.length;
  const readyCerts = certs.filter(c => c.status === "Ready").length;
  
  let totalPdfs = 0;
  let totalTests = 0;
  certs.forEach(c => {
    totalPdfs += (c.pdfs || []).length;
    totalTests += (c.practiceTests || []).length;
  });

  const statsContainer = document.getElementById("stats-row");
  if (!statsContainer) return;

  statsContainer.innerHTML = `
    <div class="stat-card">
      <div class="stat-value">${totalCerts}</div>
      <div class="stat-label">exam tracks</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${readyCerts}</div>
      <div class="stat-label">available guides</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${totalPdfs}</div>
      <div class="stat-label">PDF documents</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${totalTests}</div>
      <div class="stat-label">practice resources</div>
    </div>
  `;
}

function renderCards() {
  if (!state.data) return;
  const container = document.getElementById("cert-grid");
  if (!container) return;

  const query = state.searchQuery.toLowerCase().trim();
  const filtered = state.data.certifications.filter(cert => {
    const matchesFilter = state.activeFilter === "all" || cert.provider === state.activeFilter;
    const matchesSearch = !query || 
      cert.code.toLowerCase().includes(query) ||
      cert.title.toLowerCase().includes(query) ||
      cert.description.toLowerCase().includes(query) ||
      (cert.domains || []).some(d => d.name.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  }).sort((a, b) => {
    const rank = s => (s === "Ready" ? 0 : s === "Planned" ? 1 : 2);
    return rank(a.status) - rank(b.status);
  });

  const count = document.getElementById("results-count");
  if (count) count.textContent = `${filtered.length} of ${state.data.certifications.length} tracks`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        No certification tracks found. Try another topic or provider.
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(cert => {
    const isActive = cert.id === state.activeCertId;
    const guideAvailable = cert.status === "Ready";
    const providerBadgeClass = cert.provider === "aws" ? "badge-aws" : "badge-azure";

    return `
      <div class="cert-card ${isActive ? 'active' : ''}" role="button" tabindex="0" aria-pressed="${isActive}" aria-controls="detail-view" data-cert-id="${escapeHtml(cert.id)}" data-guide="${guideAvailable ? "available" : "planned"}">
        <div>
          <div class="cert-card-header">
            <span class="cert-code">${escapeHtml(cert.code)}</span>
            <div class="cert-badges">
              <span class="badge ${providerBadgeClass}">${cert.provider === "aws" ? "AWS" : cert.id === "gh-900" ? "GitHub" : "Microsoft"}</span>
              ${renderGuideBadge(guideAvailable)}
            </div>
          </div>
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-desc">${escapeHtml(cert.description)}</p>
        </div>
        <div class="cert-footer">
          <span>${escapeHtml(cert.level)}</span>
          <span class="card-action">
            ${guideAvailable ? "Open guide →" : "View exam outline →"}
          </span>
        </div>
      </div>
    `;
  }).join("");
  container.querySelectorAll(".cert-card").forEach(card => {
    card.addEventListener("click", () => selectCertification(card.dataset.certId));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectCertification(card.dataset.certId);
      }
    });
  });
}

function renderGuideBadge(guideAvailable) {
  return guideAvailable
    ? '<span class="badge badge-ready">Guide available</span>'
    : '<span class="badge badge-planned">Guide planned</span>';
}

function selectCertification(certId) {
  state.activeCertId = certId;
  renderCards();
  renderActiveDetail();
  
  const detailEl = document.getElementById("detail-view");
  if (detailEl) {
    detailEl.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    detailEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }
}

function renderActiveDetail() {
  const container = document.getElementById("detail-view");
  if (!container) return;

  const cert = state.data.certifications.find(c => c.id === state.activeCertId);
  if (!cert) return;

  const guideAvailable = cert.status === "Ready";
  const repoUrl = state.data.repo.url;
  const branch = state.data.repo.branch;

  let html = `
    <div class="detail-header">
      <div class="detail-title-group">
        <div class="detail-badges">
          <span class="brand-badge">${cert.provider === "aws" ? "AWS" : cert.id === "gh-900" ? "GitHub" : "Microsoft"}</span>
          <span class="brand-badge">${cert.code}</span>
          ${renderGuideBadge(guideAvailable)}
        </div>
        <h2 id="detail-title">${escapeHtml(cert.title)}</h2>
        <div class="detail-subtitle">${escapeHtml(cert.description)}</div>
      </div>
      <div>
        <a href="${repoUrl}/tree/${branch}/${cert.path}" target="_blank" rel="noopener noreferrer" class="btn-repo">
          Repository folder
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        </a>
      </div>
    </div>

    ${guideAvailable ? "" : '<p class="planned-notice">Study materials are planned. You can review the exam blueprint and official resources below.</p>'}

    <!-- Exam Specifications -->
    <div class="specs-grid">
      <div class="spec-box">
        <div class="spec-box-label">Duration</div>
        <div class="spec-box-value">${cert.specs.duration}</div>
      </div>
      <div class="spec-box">
        <div class="spec-box-label">Question Count</div>
        <div class="spec-box-value">${cert.specs.questions}</div>
      </div>
      <div class="spec-box">
        <div class="spec-box-label">Passing Score</div>
        <div class="spec-box-value">${cert.specs.passingScore}</div>
      </div>
      <div class="spec-box">
        <div class="spec-box-label">Question Types</div>
        <div class="spec-box-value">${cert.specs.format}</div>
      </div>
    </div>
  `;

  html += `<nav class="detail-nav" aria-label="${guideAvailable ? "Guide sections" : "Exam outline sections"}">
    ${cert.pdfs?.length ? '<a href="#reading">Downloads</a>' : ''}
    ${cert.domains?.length ? '<a href="#blueprint">Blueprint</a>' : ''}
    ${cert.studyNotes?.length ? '<a href="#notes">Notes</a>' : ''}
    ${cert.practiceTests?.length ? '<a href="#practice">Practice</a>' : ''}
    <a href="#sources">Sources & credits</a>
  </nav>`;

  // PDF Downloads Hub (if active cert has PDFs)
  if (cert.pdfs && cert.pdfs.length > 0) {
    html += `
      <h3 class="section-heading" id="reading">Reading & downloads</h3>
      <p class="section-caption">Read in the suggested order, or keep a copy for offline study. Original authors and sources are credited below.</p>
      <div class="pdf-list">
        ${cert.pdfs.map(pdf => {
          const downloadUrl = pdf.relPath;
          const githubViewUrl = `${repoUrl}/blob/${branch}/${pdf.relPath}`;
          return `
            <div class="pdf-item">
              <div class="pdf-info">
                <div class="pdf-meta-line">
                  <span class="pdf-tag">${escapeHtml(pdf.role)}</span>
                  <span class="pdf-size">${pdf.pages} pages</span>
                  <span class="pdf-size">${pdf.size}</span>
                </div>
                <div class="pdf-title">${escapeHtml(pdf.title || pdf.filename)}</div>
                <div class="pdf-purpose">${escapeHtml(pdf.purpose)}</div>
                ${renderCredit(pdf.credit)}
                <span class="pdf-filename">${escapeHtml(pdf.filename)}</span>
              </div>
              <div class="pdf-actions">
                <a href="${downloadUrl}" download="${pdf.filename}" class="btn-download">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                  Download PDF
                </a>
                <a href="${githubViewUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                  Source file
                </a>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // Domain Weights Breakdown
  if (cert.domains && cert.domains.length > 0) {
    html += `
      <h3 class="section-heading" id="blueprint">Exam blueprint</h3>
      <p class="section-caption">Weights recorded in this collection. Follow the linked provider guide for the current exam objectives. Bars use the midpoint where a range is given.</p>
      ${renderCredit(cert.domains[0].credit)}
      <div class="domains-list">
        ${cert.domains.map(dom => {
          const fileLink = dom.file ? `${repoUrl}/blob/${branch}/${dom.file}` : "#";
          return `
            <div class="domain-row">
              <div class="domain-header-row">
                ${dom.file ? `<a href="${fileLink}" target="_blank" rel="noopener noreferrer" class="domain-name" style="text-decoration: underline; text-underline-offset: 3px;">${escapeHtml(dom.name)}</a>` : `<span class="domain-name">${escapeHtml(dom.name)}</span>`}
                <span class="domain-weight">${escapeHtml(dom.weightLabel || `${dom.weight}%`)}</span>
              </div>
              <div class="domain-bar-bg">
                <div class="domain-bar-fill" style="width: ${dom.weight}%;"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // Deep-Linked Markdown Notes & Practice Tests
  if (cert.studyNotes && cert.studyNotes.length > 0) {
    html += `
      <h3 class="section-heading" id="notes">Study notes</h3>
      <p class="section-caption">Topic references, walkthroughs, and glossaries. Each file opens in the repository.</p>
      <div class="links-grid">
        ${cert.studyNotes.map(n => `
          <a href="${repoUrl}/blob/${branch}/${n.file}" target="_blank" rel="noopener noreferrer" class="link-card">
            <div><span class="link-title">${escapeHtml(n.title)}</span>${renderLinkCredit(n.credit)}</div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </a>
        `).join("")}
      </div>
    `;
  }

  if (cert.practiceTests && cert.practiceTests.length > 0) {
    html += `
      <h3 class="section-heading" id="practice">Practice & review</h3>
      <p class="section-caption">Question sets and review guides. Read the explanation after committing to an answer.</p>
      <div class="links-grid">
        ${cert.practiceTests.map(t => `
          <a href="${repoUrl}/blob/${branch}/${t.file}" target="_blank" rel="noopener noreferrer" class="link-card">
            <div><span class="link-title">${escapeHtml(t.name)}</span>${renderLinkCredit(t.credit)}</div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </a>
        `).join("")}
      </div>
    `;
  }

  // Primary Sources & Credits
  if (cert.sources && cert.sources.length > 0) {
    html += `
      <h3 class="section-heading" id="sources">Sources & credits</h3>
      <p class="section-caption">Official documentation, community resources, and repository adaptations. Source terms apply to their respective materials.</p>
      <div class="source-box">
        ${cert.sources.map(src => `
          <div class="source-item">
            <div>
              <div class="source-title">${escapeHtml(src.title)}</div>
              <a href="${src.url}" target="_blank" rel="noopener noreferrer" class="source-url">${escapeHtml(src.url)}</a>
            </div>
            <span class="source-type">${escapeHtml(src.type)}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  html += `<p class="resource-credit">Collected by <a href="https://github.com/AishikTokdar">Aishik Tokdar</a>. <a href="${repoUrl}/blob/${branch}/ATTRIBUTION.md">Full file attribution and license notes</a>.</p>`;
  container.innerHTML = html;
  container.setAttribute("data-guide", guideAvailable ? "available" : "planned");
  container.setAttribute("aria-labelledby", "detail-title");
}

function renderLinkCredit(credit) {
  const name = credit?.name || "Credit pending";
  const byline = credit?.role ? `${credit.role} ${name}` : name;
  const tools = credit?.tools ? ` · created using ${credit.tools}` : "";
  return `<span class="link-credit">${escapeHtml(byline + tools)}</span>`;
}

function initSearch() {
  const searchInput = document.getElementById("search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCards();
  });

  // Keyboard shortcut '/' to focus, 'Escape' to clear and blur
  window.addEventListener("keydown", (e) => {
    const target = e.target;
    const isEditing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
    if (e.key === "/" && !isEditing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "Escape" && document.activeElement === searchInput) {
      searchInput.value = "";
      state.searchQuery = "";
      renderCards();
      searchInput.blur();
    }
  });
}

function initFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      state.activeFilter = btn.dataset.filter;
      renderCards();
    });
  });
}

function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


function renderCredit(credit) {
  if (!credit) return '<p class="resource-credit">Author credit pending.</p>';
  return `<p class="resource-credit">Credit: <a href="${escapeHtml(credit.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(credit.name)}</a>${credit.note ? ` <span>— ${escapeHtml(credit.note)}</span>` : ''}</p>`;
}

function renderContributors() {
  const container = document.getElementById("contributors-list");
  if (!container) return;
  container.innerHTML = `<ul class="contributors">${(state.data.contributors || []).map(person =>
    `<li><a href="${escapeHtml(person.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(person.name)}</a></li>`
  ).join("")}</ul>`;
}

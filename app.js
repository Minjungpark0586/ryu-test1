
(function () {
  const config = window.SITE_CONFIG;

  if (!config) {
    document.body.innerHTML = "<p style='padding:40px;font-family:sans-serif'>site-config.js 파일을 찾을 수 없습니다.</p>";
    return;
  }

  const $app = document.getElementById("app");
  const img = (key) => config.images[key] || "";
  const nl2br = (text = "") => text.replace(/\n/g, "<br />");
  const renderBullets = (items = []) =>
    items.map((item) => `<li>${item}</li>`).join("");

  const navItems = [
    { label: "대표 소개", href: "#about" },
    { label: "강점", href: "#expertise" },
    { label: "성공 사례", href: "#case-study" },
    { label: "서비스", href: "#services" },
    { label: "프로세스", href: "#process" },
    { label: "FAQ", href: "#faq" },
    { label: "문의", href: "#contact" }
  ];

  document.title = `${config.brand.name} | 외식업 매출 상승 컨설팅`;

  $app.innerHTML = `
    <div class="site-shell">
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand" href="#top" aria-label="${config.brand.name} 홈">
            <span class="brand-kicker">${config.brand.englishName}</span>
            <strong>${config.brand.name}</strong>
          </a>

          <button class="nav-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>

          <nav class="site-nav">
            ${navItems.map((item) => `<a href="${item.href}">${item.label}</a>`).join("")}
          </nav>

          <div class="header-cta">
            <a class="btn btn-ghost" href="${config.brand.kakaoLink}" target="_blank" rel="noreferrer">${config.brand.ctaPrimaryLabel}</a>
            <a class="btn btn-primary" href="tel:${config.brand.phone}">${config.brand.phoneDisplay}</a>
          </div>
        </div>
      </header>

      <main id="top">
        <section class="hero section section--hero">
          <div class="container hero-grid">
            <div class="hero-copy reveal">
              <span class="eyebrow">${config.brand.heroBadge}</span>
              <h1>${nl2br(config.brand.heroTitle)}</h1>
              <p class="hero-description">${config.brand.heroDescription}</p>

              <div class="hero-stats">
                ${config.stats
                  .map(
                    (stat) => `
                    <article class="stat-card">
                      <strong>${stat.value}</strong>
                      <span>${stat.label}</span>
                    </article>
                  `
                  )
                  .join("")}
              </div>

              <div class="hero-actions">
                <a class="btn btn-primary btn-lg" href="${config.brand.kakaoLink}" target="_blank" rel="noreferrer">${config.brand.ctaPrimaryLabel}</a>
                <a class="btn btn-ghost btn-lg" href="tel:${config.brand.phone}">${config.brand.ctaSecondaryLabel}</a>
              </div>

              <div class="hero-meta">
                <span>${config.brand.consultationHours}</span>
                <span>${config.brand.address}</span>
              </div>
            </div>

            <div class="hero-visual reveal">
              <div class="hero-image-card">
                <img src="${img("hero")}" alt="외식업 컨설팅 대표 이미지" />
                <div class="hero-image-overlay">
                  <span>${config.brand.founderLabel}</span>
                  <strong>${config.brand.founderName}</strong>
                  <p>매장 운영 · 상품성 · 마케팅을 유기적으로 연결합니다.</p>
                </div>
              </div>
              <div class="hero-floating-card">
                <span class="mini-label">WHY RYU COMPANY</span>
                <strong>광고만이 아니라 매출 구조를 설계합니다.</strong>
              </div>
            </div>
          </div>
        </section>

        <section class="section" id="about">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">${config.brand.founderLabel}</span>
              <h2>${config.brand.founderName}</h2>
              <p>${config.brand.founderIntro}</p>
            </div>

            <div class="about-grid">
              <div class="about-card about-card--profile reveal">
                <div class="profile-image">
                  <img src="${img("founder")}" alt="${config.brand.founderName}" />
                </div>
                <div class="profile-copy">
                  <h3>${config.brand.heroTitle.split("\n").join(" ")}</h3>
                  ${config.brand.founderBody.map((paragraph) => `<p>${paragraph}</p>`).join("")}
                </div>
              </div>

              <div class="about-card about-card--links reveal">
                <div class="card-head">
                  <span class="eyebrow">${config.brand.quickLinksTitle}</span>
                  <h3>대표 채널을 한 곳에 모았습니다</h3>
                </div>
                <div class="channel-grid">
                  ${config.channels
                    .map(
                      (channel) => `
                      <a class="channel-card" href="${channel.href}" target="_blank" rel="noreferrer">
                        <span class="channel-icon">${channel.icon}</span>
                        <strong>${channel.label}</strong>
                        <small>${channel.description}</small>
                      </a>
                    `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section section--soft" id="expertise">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">WHY RYU COMPANY</span>
              <h2>황일권 대표가 직접 만든 6가지 핵심 강점</h2>
              <p>창업 경험, 매장 운영, 브랜딩, 마케팅, 상품성 개선까지 외식업 성장에 필요한 요소를 한 흐름으로 제공합니다.</p>
            </div>

            <div class="expertise-grid">
              ${config.expertise
                .map(
                  (item) => `
                  <article class="expertise-card reveal">
                    <div class="expertise-media">
                      <img src="${img(item.image)}" alt="${item.title}" />
                      <span class="number-badge">${item.number}</span>
                    </div>
                    <div class="expertise-body">
                      <h3>${item.title}</h3>
                      <ul>${renderBullets(item.bullets)}</ul>
                    </div>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="section" id="case-study">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">${config.caseStudy.eyebrow}</span>
              <h2>${config.caseStudy.title}</h2>
              <p>${config.caseStudy.description}</p>
            </div>

            <div class="case-study-card reveal">
              <div class="case-top">
                <div class="case-chart-wrap">
                  <div class="case-chart">
                    ${config.caseStudy.chartValues
                      .map(
                        (value, index) => `
                        <div class="bar-slot">
                          <span class="bar" style="height:${value}%"></span>
                          <small>${index + 1}</small>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                  <div class="chart-legend">
                    <span><i class="dot dot-before"></i>초기 구간</span>
                    <span><i class="dot dot-after"></i>성장 구간</span>
                  </div>
                </div>

                <div class="case-image">
                  <img src="${img("caseStudy")}" alt="매출 성장 사례 이미지" />
                </div>
              </div>

              <div class="case-bottom">
                <article class="case-column">
                  <span class="case-chip">BEFORE</span>
                  <h3>${config.caseStudy.beforeLabel}</h3>
                  <ul>${renderBullets(config.caseStudy.before)}</ul>
                </article>

                <article class="case-column case-column--accent">
                  <span class="case-chip">AFTER</span>
                  <h3>${config.caseStudy.afterLabel}</h3>
                  <ul>${renderBullets(config.caseStudy.after)}</ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section class="section section--blue">
          <div class="container">
            <div class="section-head section-head--light reveal">
              <span class="eyebrow">${config.whyOnlyMarketingFails.eyebrow}</span>
              <h2>${config.whyOnlyMarketingFails.title}</h2>
              <p>노출 중심 접근만으로는 지속적인 매출 상승을 만들기 어렵습니다. 운영과 상품성을 함께 점검해야 광고 효율이 실제 방문과 재방문으로 이어집니다.</p>
            </div>

            <div class="three-grid">
              ${config.whyOnlyMarketingFails.items
                .map(
                  (item) => `
                  <article class="feature-card feature-card--dark reveal">
                    <span class="number-badge">${item.number}</span>
                    <h3>${item.title}</h3>
                    <ul>${renderBullets(item.bullets)}</ul>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="section" id="services">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">${config.solutions.eyebrow}</span>
              <h2>${config.solutions.title}</h2>
              <p>안에서 잘되는 매장과 밖에서 잘보이는 매장을 함께 만드는 것이 류컴퍼니의 핵심 전략입니다.</p>
            </div>

            <div class="three-grid">
              ${config.solutions.items
                .map(
                  (item) => `
                  <article class="feature-card reveal">
                    <span class="number-badge">${item.number}</span>
                    <h3>${item.title}</h3>
                    <p class="card-subtitle">${item.subtitle}</p>
                    <ul>${renderBullets(item.bullets)}</ul>
                  </article>
                `
                )
                .join("")}
            </div>

            <div class="section-head section-head--spaced reveal">
              <span class="eyebrow">${config.lineup.eyebrow}</span>
              <h2>${config.lineup.title}</h2>
            </div>

            <div class="package-summary-grid">
              ${config.lineup.summary
                .map(
                  (item) => `
                  <article class="package-summary-card reveal">
                    <div class="package-summary-head">
                      <h3>${item.title}</h3>
                      <div class="price-wrap">
                        <strong>${item.price}</strong>
                        <span>${item.note}</span>
                      </div>
                    </div>
                    <ul>${renderBullets(item.bullets)}</ul>
                  </article>
                `
                )
                .join("")}
            </div>

            <div class="package-detail-stack">
              ${config.packages
                .map(
                  (pkg) => `
                  <section class="package-detail reveal" id="package-${pkg.id}">
                    <div class="package-title-row">
                      <div>
                        <span class="eyebrow">PACKAGE DETAIL</span>
                        <h3>${pkg.title}</h3>
                      </div>
                      <div class="price-wrap price-wrap--detail">
                        <strong>${pkg.price}</strong>
                        <span>${pkg.note}</span>
                      </div>
                    </div>

                    <div class="package-columns package-columns--${pkg.columns.length >= 5 ? "5" : "3"}">
                      ${pkg.columns
                        .map(
                          (column) => `
                          <article class="package-item">
                            <h4>${column.title}</h4>
                            <ul>${renderBullets(column.bullets)}</ul>
                          </article>
                        `
                        )
                        .join("")}
                    </div>
                  </section>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="section section--dark problem-section">
          <div class="problem-bg">
            <img src="${img("problem")}" alt="마케팅 고민 배경 이미지" />
          </div>
          <div class="container problem-inner">
            <div class="section-head section-head--light reveal">
              <span class="eyebrow">${config.problemSection.eyebrow}</span>
              <h2>${config.problemSection.title}</h2>
              <p>많은 외식업 사장님들이 반복해서 겪는 현실적인 고민을 정리했습니다.</p>
            </div>

            <div class="problem-grid">
              ${config.problemSection.cards
                .map(
                  (item) => `
                  <article class="problem-card reveal">
                    <p>${item}</p>
                  </article>
                `
                )
                .join("")}
            </div>

            <div class="stop-card reveal">
              <span>${config.problemSection.stopMessageTop}</span>
              <strong>${config.problemSection.stopMessageMain}</strong>
              <p>${config.problemSection.stopMessageBottom}</p>
            </div>
          </div>
        </section>

        <section class="section section--soft">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">${config.differentiation.eyebrow}</span>
              <h2>${config.differentiation.title}</h2>
            </div>

            <div class="comparison-card reveal">
              <div class="comparison-header">
                <div></div>
                <div class="comparison-col comparison-col--our">${config.brand.name}</div>
                <div class="comparison-col">${"타사"}</div>
              </div>

              ${config.differentiation.rows
                .map(
                  (row) => `
                  <div class="comparison-row">
                    <div class="comparison-label">${row.label}</div>
                    <div class="comparison-value comparison-value--our">${row.our}</div>
                    <div class="comparison-value">${row.other}</div>
                  </div>
                `
                )
                .join("")}
            </div>

            <div class="value-card reveal">
              <div class="value-bg">
                <img src="${img("value")}" alt="매출 상승 제안 이미지" />
              </div>
              <div class="value-copy">
                <span class="eyebrow">VALUE PROPOSITION</span>
                <h3>${config.differentiation.propositionTitle}</h3>
                <p>${config.differentiation.propositionText}</p>
              </div>
            </div>
          </div>
        </section>

        <section class="section" id="process">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">${config.process.eyebrow}</span>
              <h2>${config.process.title}</h2>
            </div>

            <div class="process-grid">
              ${config.process.items
                .map(
                  (item) => `
                  <article class="process-card reveal">
                    <div class="process-image">
                      <img src="${img(item.image)}" alt="${item.title}" />
                      <span class="number-badge">${item.number}</span>
                    </div>
                    <div class="process-body">
                      <h3>${item.title}</h3>
                      <ul>${renderBullets(item.bullets)}</ul>
                    </div>
                  </article>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="section section--faq" id="faq">
          <div class="container">
            <div class="section-head reveal">
              <span class="eyebrow">${config.faq.eyebrow}</span>
              <h2>${config.faq.title}</h2>
              <p>실제 상담 전에 가장 많이 문의주시는 질문을 정리했습니다.</p>
            </div>

            <div class="faq-list">
              ${config.faq.items
                .map(
                  (item, index) => `
                  <details class="faq-item reveal" ${index === 0 ? "open" : ""}>
                    <summary>
                      <span>Q.</span>
                      <strong>${item.question}</strong>
                    </summary>
                    <div class="faq-answer">
                      <p>${item.answer}</p>
                    </div>
                  </details>
                `
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="section section--cta" id="contact">
          <div class="cta-bg">
            <img src="${img("closing")}" alt="문의 배경 이미지" />
          </div>
          <div class="container cta-inner reveal">
            <span class="eyebrow">${config.closing.eyebrow}</span>
            <h2>${config.closing.title}</h2>
            <p>${config.closing.description}</p>

            <div class="hero-actions hero-actions--center">
              <a class="btn btn-primary btn-lg" href="${config.brand.kakaoLink}" target="_blank" rel="noreferrer">${config.closing.primaryLabel}</a>
              <a class="btn btn-ghost btn-lg btn-ghost--light" href="tel:${config.brand.phone}">${config.closing.secondaryLabel}</a>
            </div>

            <div class="closing-meta">
              <span>${config.brand.phoneDisplay}</span>
              <span>${config.brand.consultationHours}</span>
              <span>${config.brand.address}</span>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <strong>${config.brand.name}</strong>
            <p>${config.brand.footerDescription}</p>
          </div>

          <div class="footer-links">
            <a href="${config.brand.kakaoLink}" target="_blank" rel="noreferrer">${config.brand.ctaPrimaryLabel}</a>
            <a href="tel:${config.brand.phone}">${config.brand.phoneDisplay}</a>
            <a href="${config.channels[0].href}" target="_blank" rel="noreferrer">Instagram</a>
            <a href="${config.channels[1].href}" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
        <div class="container footer-note">${config.brand.footerNote}</div>
      </footer>

      <div class="sticky-contact" aria-label="고정 문의 바">
        <div class="sticky-contact__label">${config.brand.stickyText}</div>
        <div class="sticky-contact__actions">
          <a class="sticky-btn sticky-btn--primary" href="${config.brand.kakaoLink}" target="_blank" rel="noreferrer">카카오톡</a>
          <a class="sticky-btn" href="tel:${config.brand.phone}">전화하기</a>
          <a class="sticky-btn sticky-btn--icon" href="${config.channels[0].href}" target="_blank" rel="noreferrer">인스타</a>
          <a class="sticky-btn sticky-btn--icon" href="${config.channels[1].href}" target="_blank" rel="noreferrer">유튜브</a>
        </div>
      </div>
    </div>
  `;

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("menu-open", isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.08
    }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

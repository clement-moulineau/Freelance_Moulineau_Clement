(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;
  const isHomePage = Boolean(document.getElementById("metrics"));

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value == null ? "" : value;
    });
  };
  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  };

  setText("[data-name]", content.site.name);
  setText("[data-year]", content.site.year);
  document.querySelectorAll("[data-text]").forEach((element) => {
    const value = element.dataset.text.split(".").reduce((object, key) => object && object[key], content);
    if (typeof value === "string") element.textContent = value;
  });

  if (!isHomePage) return;

  const initials = content.site.name.replace(/[\[\]]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  setText("[data-initials]", initials || "DA");
  const portrait = document.querySelector(".portrait");
  portrait.src = content.site.photo;
  portrait.alt = content.site.name + " — Data Analyst freelance";
  portrait.addEventListener("error", () => {
    portrait.hidden = true;
  });

  document.title = isHomePage
    ? content.site.name + " — " + content.site.role + " | Bordeaux · Paris"
    : content.legal.title + " — " + content.site.name;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = isHomePage
    ? content.hero.intro + " " + content.hero.locations + "."
    : content.legal.metaDescription.replace("[PRÉNOM NOM]", content.site.name);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = document.title;
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = content.hero.intro;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (content.site.domain && !content.site.domain.includes("exemple.fr")) {
    if (canonical) canonical.href = content.site.domain.replace(/\/$/, "") + "/";
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.content = content.site.domain.replace(/\/$/, "") + "/" + content.site.photo;
  } else {
    if (canonical) canonical.remove();
  }

  const emailLink = document.querySelector("[data-email-link]");
  emailLink.href = "mailto:" + content.site.email;
  emailLink.textContent = content.site.email;

  const metrics = document.getElementById("metrics");
  content.about.metrics.forEach((metric) => {
    const item = makeElement("div", "metric");
    item.append(makeElement("strong", "metric-value", metric.value), makeElement("span", "metric-label", metric.label));
    metrics.append(item);
  });

  const services = document.getElementById("service-list");
  content.services.items.forEach((service, index) => {
    const card = makeElement("article", "service-card");
    card.append(makeElement("span", "service-icon", service.icon), makeElement("span", "card-index", String(index + 1).padStart(2, "0")), makeElement("h3", "", service.title), makeElement("p", "", service.description));
    services.append(card);
  });

  const skills = document.getElementById("skill-list");
  content.skills.items.filter(Boolean).forEach((skill) => skills.append(makeElement("span", "skill-badge", skill.trim())));

  const projects = document.getElementById("project-list");
  content.projects.items.forEach((project, index) => {
    const card = makeElement("article", "project-card");
    card.append(makeElement("p", "project-sector", String(index + 1).padStart(2, "0") + " / " + project.sector));
    const details = makeElement("dl", "project-details");
    [["Contexte", project.context], ["Mission", project.mission], ["Résultat", project.result]].forEach(([label, value]) => {
      details.append(makeElement("dt", "", label), makeElement("dd", label === "Résultat" ? "project-result" : "", value));
    });
    card.append(details);
    projects.append(card);
  });

  const experiences = document.getElementById("experience-list");
  content.experience.items.forEach((experience) => {
    const item = makeElement("li", "timeline-item");
    const heading = makeElement("div", "timeline-heading");
    heading.append(makeElement("h3", "", experience.role), makeElement("span", "timeline-dates", experience.dates));
    item.append(heading, makeElement("p", "timeline-company", experience.company));
    const achievements = makeElement("ul", "");
    experience.achievements.forEach((achievement) => achievements.append(makeElement("li", "", achievement)));
    item.append(achievements);
    experiences.append(item);
  });

  const education = document.getElementById("education-list");
  content.experience.education.filter(Boolean).forEach((item) => education.append(makeElement("li", "", item)));
  if (content.experience.certifications.length) {
    document.getElementById("certifications-block").hidden = false;
    content.experience.certifications.forEach((item) => document.getElementById("certification-list").append(makeElement("li", "", item)));
  }

  if (content.testimonials.items.length) {
    document.getElementById("temoignages").hidden = false;
    const list = document.getElementById("testimonial-list");
    content.testimonials.items.forEach((testimonial) => {
      const card = makeElement("figure", "testimonial-card");
      card.append(makeElement("blockquote", "", testimonial.quote), makeElement("figcaption", "", testimonial.author + (testimonial.role ? " · " + testimonial.role : "")));
      list.append(card);
    });
  }

  const socials = document.getElementById("social-links");
  const profileLinks = [
    { key: "malt", label: content.contact.maltLabel },
    { key: "linkedin", label: content.contact.linkedinLabel }
  ];
  profileLinks.forEach(({ key, label }) => {
    const url = content.site.profiles[key];
    if (!url || url.endsWith("/")) return;
    const link = makeElement("a", "text-link", label + " ↗");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    socials.append(link);
  });

  const calendar = document.querySelector("[data-calendar-link]");
  if (content.site.calendarUrl) {
    calendar.href = content.site.calendarUrl;
    calendar.hidden = false;
  }

  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (content.site.formspreeEndpoint) {
    form.action = content.site.formspreeEndpoint;
  } else {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "Le formulaire n’est pas encore configuré. Vous pouvez me contacter par e-mail.";
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }));

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: content.site.name,
      jobTitle: content.site.role,
      email: "mailto:" + content.site.email,
      url: content.site.domain || undefined,
      image: content.site.domain ? content.site.domain.replace(/\/$/, "") + "/" + content.site.photo : undefined,
      sameAs: Object.values(content.site.profiles).filter((url) => url && !url.endsWith("/")),
      address: [
        { "@type": "PostalAddress", addressLocality: "Bordeaux", addressCountry: "FR" },
        { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" }
      ],
      knowsAbout: content.skills.items
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: content.site.name + " — " + content.site.role,
      description: content.hero.intro,
      email: content.site.email,
      url: content.site.domain || undefined,
      areaServed: ["Bordeaux", "Paris", "France"],
      priceRange: "Sur devis",
      founder: { "@type": "Person", name: content.site.name }
    }
  ];
  structuredData.forEach((data) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.append(script);
  });
})();

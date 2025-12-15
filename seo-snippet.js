// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.aoa-smile.com",
    googleSiteVerification: "DIEvt1x1r_1CNrFdUXd9hl3aEeMrfITtoWHnt3hDlwQ"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.aoa-smile.com/","title_tag":"Braces & Invisalign in Johnstown & Altoona | Allegheny Ortho","meta_description":"AOA offers braces and Invisalign services in Johnstown, Altoona & Somerset. Personalized patient care, teeth straightening for teens and adults, and flexible financing available."},{"page_url":"https://www.aoa-smile.com/our-doctors","title_tag":"Orthodontists in Johnstown, Altoona & Somerset | Allegheny Ortho","meta_description":"Meet our orthodontic specialists providing braces and Invisalign in Johnstown, Altoona and Somerset. Expert teeth straightening and personalized care from AOA doctors."},{"page_url":"https://www.aoa-smile.com/our-team","title_tag":"Personalized Patient Care in Johnstown & Altoona | Allegheny Ortho","meta_description":"Our caring team delivers personalized patient care for braces and Invisalign across Johnstown, Altoona and Somerset. Friendly staff focused on great orthodontic outcomes."},{"page_url":"https://www.aoa-smile.com/patient-reviews","title_tag":"Patient Reviews - Braces & Invisalign | Allegheny Ortho","meta_description":"Read patient reviews about braces and Invisalign treatment at our Johnstown, Altoona and Somerset offices. Real stories of teeth straightening and excellent personalized care."},{"page_url":"https://www.aoa-smile.com/appointment-information","title_tag":"Early Orthodontic Treatment & Appointments | Allegheny Ortho","meta_description":"Schedule your free initial exam for early orthodontic treatment in Altoona, Johnstown or Somerset. Learn about braces and Invisalign options and treatment timelines."},{"page_url":"https://www.aoa-smile.com/financial-information","title_tag":"Financing for Braces & Invisalign | Allegheny Ortho","meta_description":"Affordable braces and Invisalign in Johnstown, Altoona and Somerset. Flexible payment plans, interest-free options, and insurance assistance to fit your needs."},{"page_url":"https://www.aoa-smile.com/patient-forms","title_tag":"New Patient Forms - Braces & Invisalign | Allegheny Ortho","meta_description":"Download and complete patient and insurance forms for braces or Invisalign before your first visit to our Johnstown, Altoona or Somerset offices."},{"page_url":"https://www.aoa-smile.com/tour-our-offices","title_tag":"Offices in Johnstown, Altoona & Somerset | Allegheny Ortho","meta_description":"Tour our Johnstown, Altoona and Somerset offices offering braces and Invisalign with a focus on personalized patient care for teens and adults."},{"page_url":"https://www.aoa-smile.com/faq","title_tag":"Orthodontics FAQ - Braces & Invisalign | Allegheny Ortho","meta_description":"Answers about braces, Invisalign, treatment length, costs, retainers and early orthodontic treatment. Serving patients in Johnstown, Altoona and Somerset."}],"keywords":["Orthodontic Braces Johnstown","Braces and Invisalign Altoona","Braces and Invisalign Somerset","Teeth straightening Johnstown","Early Orthodontic treatment Altoona","AOA orthodontics Somerset","Personalized patient care Johnstown Altoona and Somerset","Orthodontics for teens Altoona","Offices in Johnstown Altoona Somerset","Braces and Invisalign Altoona"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.aoa-smile.com/#organization",
      "name": "Allegheny Orthodontic Associates",
      "url": "https://www.aoa-smile.com/",
      "logo": "https://static.wixstatic.com/media/e8c2d5_f258a9e322954c17a4fa6d45132662e0~mv2.png",
      "description": "Allegheny Orthodontic Associates is an orthodontic practice founded in 1956 that provides personalized orthodontic care including braces and Invisalign across three offices in Johnstown, Altoona, and Somerset, Pennsylvania.",
      "foundingDate": "1956",
      "founder": {
        "@type": "Person",
        "name": "Dr. Dalton Blough"
      },
      "memberOf": {
        "@type": "Organization",
        "name": "Schulman Group"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-814-262-0123",
        "contactType": "customer service",
        "areaServed": "US",
        "availableLanguage": "English"
      },
      "subOrganization": [
        {
          "@type": "Dentist",
          "@id": "https://www.aoa-smile.com/#johnstown",
          "name": "Allegheny Orthodontic Associates - Johnstown",
          "url": "https://www.aoa-smile.com/",
          "telephone": "+1-814-262-0123",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "344 Budfield St.",
            "addressLocality": "Johnstown",
            "addressRegion": "PA",
            "postalCode": "15904",
            "addressCountry": "US"
          }
        },
        {
          "@type": "Dentist",
          "@id": "https://www.aoa-smile.com/#altoona",
          "name": "Allegheny Orthodontic Associates - Altoona",
          "url": "https://www.aoa-smile.com/",
          "telephone": "+1-814-943-7786",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "815 Logan Blvd",
            "addressLocality": "Altoona",
            "addressRegion": "PA",
            "postalCode": "16602",
            "addressCountry": "US"
          }
        },
        {
          "@type": "Dentist",
          "@id": "https://www.aoa-smile.com/#somerset",
          "name": "Allegheny Orthodontic Associates - Somerset",
          "url": "https://www.aoa-smile.com/",
          "telephone": "+1-814-443-3838",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "W. Patriot St.",
            "addressLocality": "Somerset",
            "addressRegion": "PA",
            "postalCode": "15501",
            "addressCountry": "US"
          }
        }
      ],
      "availableService": [
        {
          "@type": "Service",
          "name": "Invisalign",
          "description": "Clear aligner treatment for teens and adults, including Invisalign Teen and Invisalign Care offered by a fully digital office."
        },
        {
          "@type": "Service",
          "name": "Traditional Braces",
          "description": "Comprehensive orthodontic treatment using various types of braces to create beautiful smiles for children and adults."
        },
        {
          "@type": "Service",
          "name": "Early Treatment",
          "description": "Assessment and interceptive orthodontic treatment for children recommended when necessary."
        },
        {
          "@type": "Service",
          "name": "Surgical Orthodontics",
          "description": "Orthodontic treatment coordinated with surgical procedures when indicated."
        },
        {
          "@type": "Service",
          "name": "Appliances & Retainers",
          "description": "Fabrication and management of orthodontic appliances and retainers, including lab-made devices."
        }
      ]
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();

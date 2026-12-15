(function () {
  var nav = document.getElementById("mainNav");
  if (nav && !nav.classList.contains("solid")) {
    var onScroll = function () {
      if (window.scrollY > 60) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var PROJECTS = {
    fpl: {
      title: "Autonomous Conductor Sag Measurement Device",
      tags: "Integrated Product & Process Design Program · Florida Power & Light",
      href: "projects/fpl-capstone.html",
      media: [
        {
          src: "assets/img/fpl/hero-prototype.png",
          wide: true,
          cover: true,
          caption: "Fall Prototype System Integration Test: Uniting iPad app, power, Pi Pico, and motor & mechanical hardware."
        },
        {
          video: "assets/media/fpl-poc.mp4",
          poster: "assets/img/fpl/poc-poster.jpg",
          wide: true,
          cover: true,
          caption: "Proof-of-Concept Test: Two-axis servo-powered mount smoothly tracking a curve."
        }
      ],
      objective:
        "<p>Build a portable optical system that helps Florida Power &amp; Light field crews automatically find overhead power lines, measure cable sag, and log field inspection data from an iPad.</p>",
      contribution:
        "<ul><li><strong>Project Management:</strong> Led team timelines, hardware sourcing, purchase forms, and integration across mechanical, electrical, computer vision, and iOS subteams.</li><li><strong>Communication:</strong> Coordinated a fluid, rotating schedule across our 7-member team, UF faculty coach, and FPL liaisons for weekly meetings, memos, and site visits.</li><li><strong>Hardware &amp; Optics Selection:</strong> Selected the cameras, lenses, and LiDAR hardware through technical research and direct manufacturer consultation to validate optical performance.</li><li><strong>Mechanical CAD:</strong> Led the mechanical team to design 3D CAD across every prototype iteration, from early laser test rigs to the Fall Prototype assembly.</li><li><strong>Electrical Integration:</strong> Worked alongside the electrical team to wire the Raspberry Pi Pico, servos, and power supply, keeping harnesses organized across moving axes.</li></ul>",
      evaluationTitle: "Project Currently in Progress",
      evaluation:
        "<div class=\"nda-note\" role=\"note\" aria-label=\"NDA Notice\"><strong>NDA Notice</strong>Technical specifications, mechanical design details, and product development have been omitted due to a non-disclosure agreement from Florida Power &amp; Light.</div>"
    },
    mil: {
      title: "Autonomous Surface Vessel and Drone Hardware",
      tags: "UF Machine Intelligence Lab · RobotX Competition",
      href: "projects/uf-mil.html",
      subsections: [
        {
          title: "Quadrotor Flotation",
          subtitle: "Water-Landing Recovery System",
          galleryClass: "gallery-progression gallery-progression-compact",
          media: [
            {
              src: "assets/img/mil/investigator-calcs.png",
              containPad: true,
              caption: "<strong>Buoyancy Calculations:</strong> Finding foam volume (1.2 SF, 70% submergence, 8.5&nbsp;lb drone)."
            },
            {
              src: "assets/img/mil/investigator-sketch.png",
              containPad: true,
              caption: "<strong>Prototyping Concept:</strong> Annotated hardware layout against the physical carbon frame."
            },
            {
              src: "assets/img/mil/investigator-cad.png",
              containPad: true,
              caption: "<strong>Prototyping CAD:</strong> Two-cylinder layout verifying propeller and landing-gear clearance."
            },
            {
              src: "assets/img/mil/investigator-deliverable.jpg",
              wide: true,
              cover: true,
              caption: "<strong>Actual Deliverable:</strong> Water-landing foam recovery collar mounted to the quadrotor with 3D-printed brackets."
            }
          ],
          objective:
            "<p>Keep UF MIL&rsquo;s ~8 lb autonomous quadrotor floating safely without obstructing the propellers, sensors, or landing gear, positioning the center of mass below the center of buoyancy for stable operation during flight and water-landing recovery.</p>",
          contribution:
            "<ul><li><strong>Buoyancy &amp; Volume Sizing:</strong> Calculated required closed-cell foam volume (1.2 safety factor at 70% submergence &rarr; 6.83 L) to keep the drone positively buoyant with full onboard electronics.</li><li><strong>CAD Layout &amp; Mounting Concept:</strong> Modeled twin under-frame floats in Fusion 360 to check rotor wash and clearance, and sketched removable 3D-printed leg-clamp mounts.</li><li><strong>Skills Applied:</strong> 3D modeling, fluids calculations, and GitHub design tracking.</li></ul>",
          evaluation:
            "<p>Buoyancy sizing and packaging studies allowed for designing a foam recovery collar, completed and mounted on the drone for RobotX competition readiness.</p>"
        },
        {
          title: "ASV Camera Mount",
          subtitle: "Waterproof Enclosure Mounting",
          galleryClass: "gallery-progression",
          media: [
            {
              src: "assets/img/mil/camera-proto-sled.jpg",
              containPad: true,
              caption: "<strong>Prototype:</strong> Early 3D-printed internal sled test-fitted around the camera lens and housing."
            },
            {
              src: "assets/img/mil/camera-proto-parts.jpg",
              containPad: true,
              caption: "<strong>Parts:</strong> Designed and printed clamp mounts, integrated 80-20 leg brackets, and internal camera sled."
            },
            {
              src: "assets/img/mil/camera-cad-split.png",
              containPad: true,
              caption: "<strong>Full Assembly:</strong> Complete CAD assembly integrating new mounts, acrylic housing, and camera sled."
            },
            {
              src: "assets/img/mil/camera-proto-assembled.jpg",
              wide: true,
              containPad: true,
              caption: "<strong>In-Person Assembly:</strong> Completed assembly with clamps, acrylic tube, sealed end caps, and camera sled housing."
            }
          ],
          objective:
            "<p>Replace a cracking boat camera bracket with a rigid, serviceable mount that locks the waterproof camera enclosure at a 15&deg; downward angle onto parallel 80-20 aluminum rails.</p>",
          contribution:
            "<ul><li><strong>Tolerance &amp; Fit Prototyping:</strong> Iterated internal camera sled clearances in PLA so M2 fasteners and USB cabling assemble cleanly inside the sealed tube.</li><li><strong>80-20 Structural Packaging:</strong> Re-indexed the split-clamp leg spacing and hole geometry in Fusion 360 to match the physical boat superstructure rails.</li><li><strong>3D Printing Fabrication &amp; Skills:</strong> Designed, printed, and assembled the final marine-ready assembly using 3D modeling and GitHub issue workflows.</li></ul>",
          evaluation:
            "<p>Delivered a fully assembled enclosure mount that resolved fit and rail-alignment issues for the lab&rsquo;s NaviGator ASV, with a redesigned camera sled enabling easy assembly and disassembly.</p>"
        }
      ]
    },
    ftc: {
      title: "FTC Robot and Optimization Research",
      tags: "FIRST Tech Challenge Team 516 · Design & FEA Analysis",
      href: "projects/ftc-robotics.html",
      media: [
        {
          video: "assets/media/ftc-match.mp4",
          poster: "assets/img/ftc/match-poster.jpg",
          wide: true,
          cover: true,
          caption: "Competition Match Video: Team 516 scoring field elements during autonomous and teleoperated play."
        },
        {
          src: "assets/img/ftc/robot-cad-hero.png?v=2",
          tall: true,
          caption: "Complete custom robot designed in Fusion 360."
        },
        {
          src: "assets/img/ftc/robot-field.webp",
          tall: true,
          caption: "Completed robot on the competition field."
        },
        {
          groupTitle: "CAD Robot Subsystems",
          items: [
            {
              src: "assets/img/ftc/dr4b-cad.png?v=2",
              caption: "Lift"
            },
            {
              src: "assets/img/ftc/claw-arm-cad.png?v=2",
              caption: "Claw &amp; Arm"
            },
            {
              src: "assets/img/ftc/gearbox-cad.png?v=2",
              caption: "Lift Gearbox"
            },
            {
              src: "assets/img/ftc/drivetrain-cad.png?v=2",
              caption: "Drivetrain"
            }
          ]
        },
        {
          groupTitle: "FEA Analysis",
          rowClass: "gallery-row-2",
          items: [
            {
              src: "assets/img/ftc/fea-sideplate.png",
              caption: "FEA simulation with optimal fillet radius."
            },
            {
              src: "assets/img/ftc/fea-chart.png",
              caption: "Max Von Mises stress vs. cutout fillet radius."
            }
          ]
        }
      ],
      objective:
        "<p>Design a robust, efficient, and capable competition robot to reliably score field elements autonomously and under teleoperated control, while using stress simulation to optimally reduce chassis weight.</p>",
      contribution:
        "<ul><li><strong>Full-Robot Mechanical Design:</strong> Designed every subsystem in Fusion 360 following initial prototyping and research, including the mecanum drivetrain, high-speed lift, dual-side scoring linkage, and claw.</li><li><strong>Structural Stress Analysis (FEA):</strong> Simulated 24 triangular-cutout fillet radii (0.00&ndash;11.50 mm) under a 100 N impact load in Fusion 360, identifying a 3.50 mm fillet radius to minimize stress concentration without unnecessary chassis mass.</li><li><strong>Skills Applied:</strong> CAD, FEA, mechanism &amp; linkage design, sensor integration, waterjet fabrication, 3D printing, bandsaw, drill press, hacksaw, and iterative field testing.</li></ul>",
      evaluation:
        "<p>Ranked top 10 in Florida with a 208-point high score, won Inspire and Think Award at League Championship, achieved 4-second scoring cycles, and ran the entire season with zero mechanical lift or linkage failures.</p>",
      docs: [
        {
          title: "Engineering Portfolio",
          summary: "Drivetrain, odometry, DR4B lift, gearbox/linkage, claw kinematics, vision, and outreach.",
          href: "assets/docs/FTC_516_Engineering_Portfolio_2022_23.pdf",
          prefix: "assets/img/docs/port-p",
          ext: ".jpg",
          total: 16
        },
        {
          title: "FEA Perforated Plate Analysis",
          summary: "Fusion 360 static-stress simulations, load derivations, power-law regression, and raw data.",
          href: "assets/docs/IB_Physics_Internal_Assessment_FEA.pdf",
          prefix: "assets/img/docs/ia-p",
          ext: ".jpg",
          total: 14
        }
      ]
    },
    dml: {
      title: "Precision Machined Air Engine",
      tags: "Design & Manufacturing Lab · CNC, Lathe & Mill",
      href: "projects/dml-air-engine.html",
      media: [
        {
          src: "assets/img/dml/engine-bench-zoom.jpg",
          cover: true,
          caption: "Four completed air engines."
        },
        {
          src: "assets/img/dml/drawing-wheel.png",
          caption: "Flywheel engineering drawing with GD&amp;T tolerances."
        },
        {
          src: "assets/img/dml/mir-wheel.png",
          caption: "Sample Manufacturing Inspection Record template."
        },
        {
          video: "assets/media/dml-poster-loop.mp4",
          poster: "assets/img/dml/engine-poster.jpg",
          cover: true,
          caption: "Air engine bench test with compressed air."
        }
      ],
      objective:
        "<p>Take a multi-part mechanical assembly from formal engineering blueprints all the way through manual and CNC machining, precision quality inspection, and live compressed-air testing.</p>",
      contribution:
        "<ul><li><strong>Engineering Drafting &amp; GD&amp;T:</strong> Created SolidWorks production drawings for each part in the air engine assembly with tight counterbore tolerances, datums, and threading specifications.</li><li><strong>Quality Inspection:</strong> Audited critical dimensions using calipers, machine DROs, and thread gauges to verify part accuracy before assembly.</li><li><strong>Hands-On Machining &amp; Skills:</strong> Trained and fabricated metal parts on Bridgeport manual mills, South Bend engine lathes, and CNC mills alongside SolidWorks and ASME GD&amp;T.</li></ul>",
      evaluation:
        "<p>All four air engines passed every inspection check with zero rework and spun smoothly at high RPM under shop compressed air.</p>"
    },
    interntrack: {
      title: "InternTrack App",
      tags: "",
      href: null,
      media: [
        {
          src: "assets/img/extra/interntrack-dash.png?v=2",
          wide: true,
          caption: "Sample board tracking aerospace and robotics internships from discovery through offer."
        }
      ],
      objective:
        "<p>Save hours of manual job searching at zero cost by checking company career pages across platforms like Greenhouse, Lever, and Workday every morning and highlighting the strongest internship matches automatically, fully customizable around my resume, target roles, locations, preferred companies, and custom search criteria.</p>",
      contribution:
        "<ul><li><strong>Automation &amp; AI Scoring:</strong> Built a scheduled Python &amp; Playwright scraper paired with Gemini AI resume scoring and a daily email digest.</li><li><strong>Web Application &amp; Skills:</strong> Built the live React + TypeScript tracker backed by Supabase, GitHub Actions, and automated link checks.</li></ul>",
      evaluation:
        "<p>Runs reliably every weekday, tracking engineering job repositories and delivering a personalized list of top-scored openings across major engineering companies and research labs while keeping the entire internship application process streamlined and easy to manage.</p>"
    },
    cannon: {
      title: "Pneumatic Ballistics Research",
      tags: "",
      href: null,
      media: [
        {
          video: "assets/media/cannon-test.mp4",
          poster: "assets/img/extra/cannon-poster.jpg",
          wide: true,
          cover: true,
          caption: "Launch trial capturing compressed-air projectile firing and radar velocity tracking."
        },
        {
          src: "assets/img/extra/cannon-graph.png",
          caption: "Predicted vs. radar-measured projectile exit velocity."
        },
        {
          src: "assets/img/extra/cannon-parts.jpg",
          caption: "Schedule 40 PVC, solenoid valve, gauges, etc."
        }
      ],
      objective:
        "<p>Test how well classical thermodynamics equations predict the actual exit speed of a projectile launched by compressed air across varying pressures while experimentally determining the friction coefficient of the projectile against the housing.</p>",
      contribution:
        "<ul><li><strong>Analytical Modeling &amp; Testing:</strong> Derived an ideal gas launch-velocity model, assembled a Schedule 40 PVC pressure rig with a 3.2&times; safety factor, and ran 25 radar-measured launch trials.</li><li><strong>Skills Applied:</strong> Thermodynamic modeling, experimental test design, safety factoring, and regression data analysis.</li></ul>",
      evaluation:
        "<p>Showed both theoretical and real-world launch speeds follow tight logarithmic curves, quantifying friction coefficient losses that scaled empirical exit velocity to ~64% of the frictionless prediction.</p>",
      docs: [
        {
          title: "Pneumatic Ballistics Research Paper",
          summary: "Thermodynamic ideal-gas derivation, radar launch trials across 200–600 kPa, friction scaling, and full appendices.",
          href: "assets/docs/IB_Physics_Extended_Essay_Pneumatic_Cannon.pdf",
          prefix: "assets/img/docs/ee-p",
          ext: ".jpg",
          total: 30
        }
      ]
    }
  };

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function renderDocThumbCard(doc) {
    var safeTitle = doc.title.replace(/"/g, "&quot;");
    var ext = doc.ext || ".jpg";
    return (
      '<a class="doc-thumb-card" href="' + doc.href + '" target="_blank" rel="noopener" data-doc-cycler data-total="' + doc.total + '" data-prefix="' + doc.prefix + '" data-ext="' + ext + '" data-title="' + safeTitle + '">' +
      '<div class="doc-thumb-col">' +
      '<div class="doc-thumb-frame">' +
      '<img src="' + doc.prefix + "01" + ext + '" alt="' + safeTitle + ' page preview" data-doc-thumb-img>' +
      "</div>" +
      '<span class="doc-thumb-page" data-doc-page-label>p. 1 / ' + doc.total + "</span>" +
      "</div>" +
      '<div class="doc-thumb-body">' +
      (doc.meta ? '<span class="doc-thumb-meta">' + doc.meta + "</span>" : "") +
      "<h3>" + doc.title + "</h3>" +
      "<p>" + doc.summary + "</p>" +
      '<span class="doc-thumb-cta">Open Full PDF \u2197</span>' +
      "</div>" +
      "</a>"
    );
  }

  function stopDocCyclers(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-doc-cycler]").forEach(function (card) {
      if (card._docTimer) {
        clearInterval(card._docTimer);
        card._docTimer = null;
      }
    });
  }

  function startDocCyclers(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-doc-cycler]").forEach(function (card) {
      if (card._docTimer) return;
      var total = parseInt(card.getAttribute("data-total"), 10) || 1;
      if (total <= 1) return;
      var prefix = card.getAttribute("data-prefix") || "";
      var ext = card.getAttribute("data-ext") || ".jpg";
      var img = card.querySelector("[data-doc-thumb-img]");
      var label = card.querySelector("[data-doc-page-label]");
      var page = 1;
      var paused = false;

      card.addEventListener("mouseenter", function () { paused = true; });
      card.addEventListener("mouseleave", function () { paused = false; });
      card.addEventListener("focusin", function () { paused = true; });
      card.addEventListener("focusout", function () { paused = false; });

      card._docTimer = setInterval(function () {
        if (paused) return;
        page = page >= total ? 1 : page + 1;
        if (img) {
          img.src = prefix + pad2(page) + ext;
        }
        if (label) {
          label.textContent = "p. " + page + " / " + total;
        }
      }, 1600);
    });
  }

  startDocCyclers(document);

  var modal = document.getElementById("caseModal");
  if (modal) {
    var mTitle = modal.querySelector("[data-m-title]");
    var mTags = modal.querySelector("[data-m-tags]");
    var mSubsections = modal.querySelector("[data-m-subsections]");
    var mGallery = modal.querySelector("[data-m-gallery]");
    var mSections = modal.querySelector("[data-m-sections]");
    var mObj = modal.querySelector("[data-m-obj]");
    var mContrib = modal.querySelector("[data-m-contrib]");
    var mEvalHeading = modal.querySelector("[data-m-eval-heading]");
    var mEval = modal.querySelector("[data-m-eval]");
    var mDocs = modal.querySelector("[data-m-docs]");
    var mDocsLinks = modal.querySelector("[data-m-docs-links]");
    var mLink = modal.querySelector("[data-m-link]");
    var mClose = modal.querySelector(".case-close");

    function renderMediaGrid(items) {
      return items
        .map(function (item) {
          if (item.groupTitle && item.items) {
            var rowCls = item.rowClass || "gallery-row-4";
            return (
              '<div class="gallery-subsystems">' +
              '<h3 class="gallery-group-title">' + item.groupTitle + "</h3>" +
              '<div class="' + rowCls + '">' + renderMediaGrid(item.items) + "</div>" +
              "</div>"
            );
          }
          var figClasses = [];
          if (item.wide) figClasses.push("wide");
          if (item.tall) figClasses.push("tall");
          var cls = figClasses.length ? ' class="' + figClasses.join(" ") + '"' : "";
          var imgClass = item.cover ? ' class="cover"' : item.containPad ? ' class="contain-pad"' : "";
          var frameStyle = item.bg ? ' style="background:' + item.bg + ';"' : "";
          var inner = item.video
            ? '<video controls autoplay muted loop playsinline preload="metadata"' + (item.cover ? ' class="cover"' : "") + (item.poster ? ' poster="' + item.poster + '"' : "") + '><source src="' + item.video + '" type="video/mp4"></video>'
            : "<img" + imgClass + ' src="' + item.src + '" alt="' + item.caption.replace(/<[^>]*>/g, "").replace(/"/g, "&quot;") + '">';
          return "<figure" + cls + '><div class="gallery-frame"' + frameStyle + ">" + inner + "</div><figcaption>" + item.caption + "</figcaption></figure>";
        })
        .join("");
    }

    function closeModal() {
      stopDocCyclers(mDocsLinks);
      modal.classList.remove("open");
      document.body.style.overflow = "";
      mGallery.innerHTML = "";
      mSubsections.innerHTML = "";
      mDocsLinks.innerHTML = "";
    }

    function openProjectModal(key) {
      var p = PROJECTS[key];
      if (!p) return;
      mTitle.textContent = p.title;
      mTags.textContent = p.tags || "";
      mTags.style.display = p.tags ? "" : "none";

      if (p.subsections && p.subsections.length) {
        mGallery.innerHTML = "";
        mGallery.style.display = "none";
        mSections.style.display = "none";
        mSubsections.style.display = "block";
        mSubsections.innerHTML = p.subsections
          .map(function (sub) {
            return (
              '<section class="proj-subsection">' +
              '<div class="subsection-head"><h3>' + sub.title + "</h3>" + (sub.subtitle ? '<span class="subsection-dot" aria-hidden="true">&middot;</span><p>' + sub.subtitle + "</p>" : "") + "</div>" +
              '<div class="modal-gallery' + (sub.galleryClass ? " " + sub.galleryClass : "") + '">' + renderMediaGrid(sub.media) + "</div>" +
              '<div class="modal-sections">' +
              '<div class="modal-section"><h3>Objective</h3><div>' + sub.objective + "</div></div>" +
              '<div class="modal-section"><h3>Contributions &amp; Skills</h3><div>' + sub.contribution + "</div></div>" +
              '<div class="modal-section results-section"><h3>Results</h3><div>' + sub.evaluation + "</div></div>" +
              "</div></section>"
            );
          })
          .join("");
      } else {
        mSubsections.innerHTML = "";
        mSubsections.style.display = "none";
        mGallery.style.display = "grid";
        mSections.style.display = "flex";
        mObj.innerHTML = p.objective;
        mContrib.innerHTML = p.contribution;
        if (mEvalHeading) {
          mEvalHeading.textContent = p.evaluationTitle || "Results";
        }
        mEval.innerHTML = p.evaluation;
        mGallery.innerHTML = renderMediaGrid(p.media);

        stopDocCyclers(mDocsLinks);
        if (p.docs && p.docs.length) {
          var hasPreviews = p.docs.some(function (d) { return d.total > 0; });
          if (hasPreviews) {
            mDocsLinks.className = p.docs.length === 1 ? "doc-thumb-cards doc-thumb-cards-single" : "doc-thumb-cards";
            mDocsLinks.innerHTML = p.docs.map(renderDocThumbCard).join("");
            startDocCyclers(mDocsLinks);
          } else {
            mDocsLinks.className = "doc-links";
            mDocsLinks.innerHTML = p.docs
              .map(function (doc) {
                return '<a class="btn-cta btn-outline-dark" href="' + doc.href + '" target="_blank" rel="noopener">' + doc.label + "</a>";
              })
              .join("");
          }
          mDocs.style.display = "block";
        } else {
          mDocsLinks.className = "doc-links";
          mDocsLinks.innerHTML = "";
          mDocs.style.display = "none";
        }
      }

      if (p.href) {
        mLink.href = p.href;
        mLink.style.display = "inline-flex";
      } else {
        mLink.style.display = "none";
      }

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      modal.scrollTop = 0;
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-project]");
      if (trigger) {
        e.preventDefault();
        openProjectModal(trigger.getAttribute("data-project"));
        return;
      }
      if (e.target === modal || e.target === mClose || e.target.closest("[data-m-close-btn]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCap = lightbox.querySelector(".lightbox-caption");
    var lbClose = lightbox.querySelector(".lightbox-close");

    function closeLightbox() {
      lightbox.classList.remove("open");
      lbImg.src = "";
    }

    document.addEventListener("click", function (e) {
      var img = e.target.closest("img[data-zoom]");
      if (img) {
        e.preventDefault();
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
        lbCap.textContent = img.getAttribute("data-caption") || img.alt || "";
        lightbox.classList.add("open");
        return;
      }
      if (e.target === lightbox || e.target === lbClose) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
})();

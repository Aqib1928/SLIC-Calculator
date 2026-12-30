"use strict";

/* ==================================
   POLICY PREMIUM RATES
================================== */

const rateData = {
  20: { "03_20": 47.73, "03_15": 64.44, "03_10": 99.04, "81_20": 106.03, PLATINUM_91: 279.48 },
  21: { "03_20": 47.77, "03_15": 64.47, "03_10": 99.07, "81_20": 106.07, PLATINUM_91: 279.51 },
  22: { "03_20": 47.82, "03_15": 64.51, "03_10": 99.10, "81_20": 106.14, PLATINUM_91: 279.55 },
  23: { "03_20": 47.87, "03_15": 64.55, "03_10": 99.13, "81_20": 106.20, PLATINUM_91: 279.58 },
  24: { "03_20": 47.93, "03_15": 64.59, "03_10": 99.16, "81_20": 106.28, PLATINUM_91: 279.61 },
  25: { "03_20": 47.99, "03_15": 64.63, "03_10": 99.20, "81_20": 106.35, PLATINUM_91: 279.67 },
  26: { "03_20": 48.05, "03_15": 64.68, "03_10": 99.24, "81_20": 106.41, PLATINUM_91: 279.69 },
  27: { "03_20": 48.13, "03_15": 64.74, "03_10": 99.28, "81_20": 106.51, PLATINUM_91: 279.75 },
  28: { "03_20": 48.22, "03_15": 64.80, "03_10": 99.32, "81_20": 106.62, PLATINUM_91: 279.79 },
  29: { "03_20": 48.31, "03_15": 64.87, "03_10": 99.37, "81_20": 106.72, PLATINUM_91: 279.84 },
  30: { "03_20": 48.42, "03_15": 64.95, "03_10": 99.43, "81_20": 106.85, PLATINUM_91: 279.91 },
  31: { "03_20": 48.54, "03_15": 65.03, "03_10": 99.49, "81_20": 106.99, PLATINUM_91: 279.98 },
  32: { "03_20": 48.67, "03_15": 65.13, "03_10": 99.56, "81_20": 107.13, PLATINUM_91: 280.05 },
  33: { "03_20": 48.83, "03_15": 65.24, "03_10": 99.64, "81_20": 107.32, PLATINUM_91: 280.14 },
  34: { "03_20": 49.00, "03_15": 65.36, "03_10": 99.72, "81_20": 107.50, PLATINUM_91: 280.21 },
  35: { "03_20": 49.20, "03_15": 65.50, "03_10": 99.82, "81_20": 107.73, PLATINUM_91: 280.33 },
  36: { "03_20": 49.43, "03_15": 65.65, "03_10": 99.93, "81_20": 107.99, PLATINUM_91: 280.44 },
  37: { "03_20": 49.69, "03_15": 65.84, "03_10": 100.06, "81_20": 108.28, PLATINUM_91: 280.59 },
  38: { "03_20": 49.99, "03_15": 66.04, "03_10": 100.20, "81_20": 108.61, PLATINUM_91: 280.73 },
  39: { "03_20": 50.32, "03_15": 66.28, "03_10": 100.36, "81_20": 108.97, PLATINUM_91: 280.89 },
  40: { "03_20": 50.71, "03_15": 66.54, "03_10": 100.55, "81_20": 109.41, PLATINUM_91: 281.10 },
  41: { "03_20": 51.14, "03_15": 66.85, "03_10": 100.76, "81_20": 109.87, PLATINUM_91: 281.31 },
  42: { "03_20": 51.63, "03_15": 67.21, "03_10": 101.00, "81_20": 110.41, PLATINUM_91: 281.58 },
  43: { "03_20": 52.17, "03_15": 67.61, "03_10": 101.28, "81_20": 110.98, PLATINUM_91: 281.87 },
  44: { "03_20": 52.79, "03_15": 68.07, "03_10": 101.61, "81_20": 111.66, PLATINUM_91: 282.20 },
  45: { "03_20": 53.47, "03_15": 68.59, "03_10": 101.97, "81_20": 112.38, PLATINUM_91: 282.58 },
  46: { "03_20": 54.23, "03_15": 69.18, "03_10": 102.40, "81_20": 113.20, PLATINUM_91: 283.01 },
  47: { "03_20": 55.07, "03_15": 69.84, "03_10": 102.88, "81_20": 114.10, PLATINUM_91: 283.52 },
  48: { "03_20": 56.00, "03_15": 70.58, "03_10": 103.44, "81_20": 115.10, PLATINUM_91: 284.07 },
  49: { "03_20": 57.02, "03_15": 71.41, "03_10": 104.07, "81_20": 116.19, PLATINUM_91: 284.72 },
  50: { "03_20": 58.13, "03_15": 72.32, "03_10": 104.77, "81_20": 117.37, PLATINUM_91: 285.44 },
  51: { "03_20": 59.35, "03_15": 73.32, "03_10": 105.57, "81_20": 118.68, PLATINUM_91: 286.28 },
  52: { "03_20": 60.66, "03_15": 74.41, "03_10": 106.44, "81_20": 120.07, PLATINUM_91: 287.18 },
  53: { "03_20": 62.09, "03_15": 75.59, "03_10": 107.39, "81_20": 121.59, PLATINUM_91: 288.18 },
  54: { "03_20": 63.62, "03_15": 76.86, "03_10": 108.43, "81_20": 123.19, PLATINUM_91: 289.27 },
  55: { "03_20": 65.27, "03_15": 78.23, "03_10": 109.54, "81_20": 124.90, PLATINUM_91: 290.43 },
  56: { "03_20": "", "03_15": 79.69, "03_10": 110.72, "81_20": "", PLATINUM_91: 291.67 },
  57: { "03_20": "", "03_15": 81.25, "03_10": 111.99, "81_20": "", PLATINUM_91: 292.98 },
  58: { "03_20": "", "03_15": "", "03_10": 113.32, "81_20": "", PLATINUM_91: 294.37 },
  59: { "03_20": "", "03_15": "", "03_10": 114.74, "81_20": "", PLATINUM_91: 295.81 },
  60: { "03_20": "", "03_15": "", "03_10": 116.25, "81_20": "", PLATINUM_91: 297.32 }
};


/* ==================================
   JEEVAN SAATHI RATES
================================== */

const jeevanRates = {
  20: 52.35,
  21: 52.59,
  22: 52.84,
  23: 53.13,
  24: 53.44,
  25: 53.80,
  26: 54.19,
  27: 54.63,
  28: 55.13,
  29: 55.69,
  30: 56.32,
  31: 57.03,
  32: 57.85,
  33: 58.77,
  34: 59.81,
  35: 60.99,
  36: 62.33,
  37: 63.82,
  38: 65.50,
  39: 67.37,
  40: 69.44,
  41: 71.72,
  42: 74.23,
  43: 76.98,
  44: 79.98,
  45: 83.25,
  46: 86.81,
  47: 90.67,
  48: 94.85,
  49: 99.37,
  50: 104.30
};

const diff19 = [
  [1, 0],
  [3, 1],
  [6, 2],
  [9, 3],
  [13, 4],
  [17, 5],
  [24, 6],
  [33, 7]
];

function get19Diff(gap) {
  const found = diff19.find(([max]) => gap <= max);
  return found ? found[1] : null;
}


/* ==================================
   POLICY PLANS
================================== */

const labels = {
  "03_10": "Endowment Plan 03/10",
  "03_15": "Endowment Plan 03/15",
  "03_20": "Endowment Plan 03/20",
  "81_20": "Golden Endowment Plan 81/20",
  PLATINUM_91: "Platinum Plan 91/10",
  JEEVAN_19: "Jeevan Saathi Plan 19/20"
};

const terms = {
  "03_10": 10,
  "03_15": 15,
  "03_20": 20,
  "81_20": 20,
  PLATINUM_91: 10,
  JEEVAN_19: 20
};

const $ = (id) => document.getElementById(id);

const money = (n) =>
  "Rs " +
  n.toLocaleString("en-PK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });


/* ==================================
   AGE CALCULATION
================================== */

function ageNearestBirthday(d, now) {
  let years = now.getFullYear() - d.getFullYear();

  let last = new Date(
    now.getFullYear(),
    d.getMonth(),
    d.getDate()
  );

  if (last > now) {
    years--;

    last = new Date(
      now.getFullYear() - 1,
      d.getMonth(),
      d.getDate()
    );
  }

  let next = new Date(
    last.getFullYear() + 1,
    d.getMonth(),
    d.getDate()
  );

  let six = new Date(last);

  six.setMonth(six.getMonth() + 6);

  return years + (
    now >= six && now < next ? 1 : 0
  );
}

function getAge() {
  if (!$("dob").value) return null;

  const p = $("dob").value
    .split("-")
    .map(Number);

  const d = new Date(
    p[0],
    p[1] - 1,
    p[2]
  );

  const now = new Date();

  if (
    d.getFullYear() !== p[0] ||
    d.getMonth() !== p[1] - 1 ||
    d.getDate() !== p[2] ||
    d > now
  ) {
    return null;
  }

  let age = ageNearestBirthday(d, now);

  if ($("gender").value === "Female") {
    age = Math.max(20, age - 2);
  }

  return age;
}

function getDobAge(id) {
  const value = $(id).value;

  if (!value) return null;

  const p = value.split("-").map(Number);

  const d = new Date(
    p[0],
    p[1] - 1,
    p[2]
  );

  const today = new Date();

  if (
    d.getFullYear() !== p[0] ||
    d.getMonth() !== p[1] - 1 ||
    d.getDate() !== p[2] ||
    d > today
  ) {
    return null;
  }

  return ageNearestBirthday(d, today);
}

function updateAge() {
  const age = getAge();

  $("age").value =
    age === null
      ? ""
      : age + " Years";
}


/* ==================================
   JOINT LIFE FIELDS
================================== */

function updateJointAges() {

  const fields = [
    ["husband-dob", "husband-age"],
    ["wife-dob", "wife-age"]
  ];

  for (const [dob, age] of fields) {

    const value = getDobAge(dob);

    const rateAge =
      value === null
        ? null
        : dob === "wife-dob"
          ? value - 2
          : value;

    $(age).value =
      rateAge === null
        ? ""
        : rateAge + " Years";
  }
}

function updateJointFields() {

  const joint =
    $("term").value === "JEEVAN_19";

  $("joint-life-fields").hidden = !joint;

  [
    "single-dob-field",
    "single-age-field",
    "single-gender-field"
  ].forEach(id => {
    $(id).hidden = joint;
  });

  $("dob").required = !joint;
  $("gender").required = !joint;

  $("husband-dob").required = joint;
  $("wife-dob").required = joint;
}

$("term").addEventListener("change", () => {

  updateJointFields();

  clear();

});

["dob", "gender"].forEach(id => {

  $(id).addEventListener(
    "change",
    updateAge
  );

});

["husband-dob", "wife-dob"].forEach(id => {

  $(id).addEventListener(
    "change",
    updateJointAges
  );

});

const now = new Date();

const todayString = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0")
].join("-");

["dob", "husband-dob", "wife-dob"].forEach(id => {
  $(id).max = todayString;
});

updateJointFields();


/* ==================================
   RESET CALCULATOR
================================== */

let current = null;

function clear() {

  current = null;

  $("results").hidden = true;
  $("empty").hidden = false;
  $("illustration").hidden = true;

  $("error").textContent = "";
  $("pdf-status").textContent = "";

}

$("calculator").addEventListener("reset", () => {

  setTimeout(() => {

    clear();

    updateAge();

    updateJointAges();

    updateJointFields();

  }, 0);

});

[
  "name",
  "dob",
  "gender",
  "term",
  "sum",
  "husband-dob",
  "wife-dob"
].forEach(id => {

  $(id).addEventListener("input", () => {

    if (current) clear();

  });

});


/* ==================================
   PREMIUM CALCULATION
================================== */

$("calculator").addEventListener("submit", e => {

  e.preventDefault();

  clear();

  const name = $("name").value.trim();

  const term = $("term").value;

  const sum = Number($("sum").value);

  if (
    !name ||
    !term ||
    !$("sum").value ||
    !Number.isFinite(sum) ||
    sum <= 0 ||
    sum > 1000000000
  ) {

    $("error").textContent =
      "Please complete all fields with valid values.";

    return;
  }

  let age;
  let rate;
  let dob;
  let gender;
  let joint = null;


  /* JEEVAN SAATHI CALCULATION */

  if (term === "JEEVAN_19") {

    const maleAge = getDobAge("husband-dob");

    const femaleAge = getDobAge("wife-dob");

    if (
      maleAge === null ||
      femaleAge === null
    ) {

      $("error").textContent =
        "Enter valid dates of birth for both male and female.";

      return;
    }

    const femaleRateAge = femaleAge - 2;

    const gap = Math.abs(
      maleAge - femaleRateAge
    );

    const diff = get19Diff(gap);

    if (diff === null) {

      $("error").textContent =
        "Age difference is outside the supplied 19 DIFF table (0–33 years).";

      return;
    }

    age = Math.max(
      maleAge,
      femaleRateAge
    ) - diff;

    rate = jeevanRates[age];

    if (typeof rate !== "number") {

      $("error").textContent =
        "19/20 rate is unavailable for adjusted age " +
        age +
        ". The supplied table covers ages 20–50.";

      return;
    }

    dob = $("husband-dob").value;

    gender = "Joint Life";

    joint = {
      maleAge,
      femaleAge,
      femaleRateAge,
      gap,
      diff,
      adjustedAge: age,
      maleDob: $("husband-dob").value,
      femaleDob: $("wife-dob").value
    };


  /* SINGLE LIFE CALCULATION */

  } else {

    dob = $("dob").value;

    gender = $("gender").value;

    age = getAge();

    if (!dob || !gender || age === null) {

      $("error").textContent =
        "Please complete all fields with valid values.";

      return;
    }

    rate = rateData[age]?.[term];

    if (
      typeof rate !== "number" ||
      !Number.isFinite(rate)
    ) {

      $("error").textContent =
        "No rate available for this age and plan.";

      return;
    }

  }


  /* ANNUAL PREMIUM */

  const additionalRate = term === "81_20" ? 2.68 : 1.25;

const adjustedRate =
  rate + additionalRate - (sum > 300000 ? 0.50 : 0);

  const premium =
    (sum / 1000) * adjustedRate + 100;

  current = {
    name,
    dob,
    gender,
    term,
    sum,
    age,
    rate: adjustedRate,
    premium,
    years: terms[term],
    joint
  };

  $("r-name").textContent = name;

  $("r-age").textContent = age + " Years";

  $("r-term").textContent = labels[term];

  $("r-sum").textContent = money(sum);

  $("r-premium").textContent = money(premium);

  $("empty").hidden = true;

  $("results").hidden = false;

});


/* ==================================
   POLICY ILLUSTRATION
================================== */

function fillIllustration() {

  if (!current) return;

  const c = current;


  /* MATURITY FOR ALL POLICY PLANS */

  const maturity = c.sum * 5;

  const totalPremium =
    c.premium * c.years;


  /* REPORT INFORMATION */

  const values = {

    "i-name": c.name,

    "i-date": new Date()
      .toLocaleDateString("en-GB"),

    "i-dob": c.dob
      .split("-")
      .reverse()
      .join("/"),

    "i-age": c.age + " Years",

    "i-gender": c.gender,

    "i-term": c.years + " Years",

    "i-sum": money(c.sum),

    "i-premium": money(c.premium),

    "i-pay-years": c.years + " Years",

    "b-sum": money(c.sum),

    "b-scheduled": money(c.sum),

    "b-maturity": money(maturity),

    "f-premium": money(c.premium),

    "f-total": money(totalPremium),

    "f-maturity": money(maturity),

    "natural-cover":
      money(c.sum) + " + Bonus",

    "accidental-cover":
      money(c.sum * 2) + " + Bonus"

  };

  Object.entries(values).forEach(([id, value]) => {

    $(id).textContent = value;

  });

  [
    "i-dob-row",
    "i-age-row",
    "i-gender-row"
  ].forEach(id => {

    $(id).hidden = !!c.joint;

  });

  $("i-plan").textContent =
    labels[c.term] + " PLAN";


  /* JOINT LIFE REPORT */

  if (c.joint) {

    $("i-dob").textContent =
      "Male: " +
      c.joint.maleDob.split("-").reverse().join("/") +
      " | Female: " +
      c.joint.femaleDob.split("-").reverse().join("/");

    $("i-age").textContent =
      "Male " + c.joint.maleAge +
      " | Female " + c.joint.femaleRateAge +
      " | Adjusted " + c.age;

    $("i-gender").textContent =
      "Joint Life (19 DIFF: " +
      c.joint.diff + ")";

  }


  /* YEAR-WISE PAYMENT TABLE */

  const body = $("payment-rows");

  body.replaceChildren();

  for (
    let start = 1;
    start <= c.years;
    start += 5
  ) {

    const end = Math.min(
      start + 4,
      c.years
    );

    const period = end - start + 1;

    const tr = document.createElement("tr");

    const rowData = [

      start + "–" + end,

      money(c.premium),

      money(c.premium * period),

      money(c.sum) + " + Bonus",

      money(c.sum * 2) + " + Bonus"

    ];

    rowData.forEach(value => {

      const td = document.createElement("td");

      td.textContent = value;

      tr.appendChild(td);

    });

    body.appendChild(tr);

  }


  /* POLICY JOURNEY */

  const journey = $("journey");

  journey.replaceChildren();

  const milestones = [

    1,

    ...Array.from(

      { length: Math.ceil(c.years / 5) },

      (_, i) => Math.min((i + 1) * 5, c.years)

    )

  ];

  [...new Set(milestones)].forEach(year => {

    const el = document.createElement("div");

    el.className = "journey-step";

    const n = document.createElement("b");

    n.textContent = year;

    const label = document.createElement("small");

    label.textContent =
      year === c.years
        ? "Maturity*"
        : "Year " + year;

    el.append(n, label);

    journey.append(el);

  });


  /* ILLUSTRATIVE GROWTH CHART */

  const max = Math.max(

    totalPremium,

    maturity,

    1

  );

  $("growth-premiums").style.height =
    Math.max(9, totalPremium / max * 100) + "%";

  $("growth-maturity").style.height =
    Math.max(9, maturity / max * 100) + "%";

  $("growth-maturity").style.opacity = "1";


  /* MATURITY DISCLOSURE */

  const report = $("pdf-report");

  if (!report.querySelector(".disclosure")) {

    const disclosure =
      document.createElement("div");

    disclosure.className = "disclosure";

    disclosure.textContent =
      "Illustrative maturity is calculated at five times the sum assured. " +
      "Actual benefits depend on policy terms and declared bonuses. " +
      "This is not a guaranteed benefit.";

    report.appendChild(disclosure);

  }

  $("illustration").hidden = false;

}


/* ==================================
   GENERATE POLICY ILLUSTRATION
================================== */

$("generate").addEventListener("click", () => {

  fillIllustration();

  $("illustration").scrollIntoView({

    behavior: "smooth"

  });

});


/* ==================================
   PRINT REPORT
================================== */

function printReport() {

  if (!current) return;

  fillIllustration();

  window.print();

}

$("print-report").addEventListener(

  "click",

  printReport

);


/* ==================================
   PDF FILENAME
================================== */

function pdfFilename() {

  const c = current;

  const safe = c.name
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .trim()
    .replace(/\s+/g, "_")
    .slice(0, 60) || "Customer";

  const date = new Date();

  const stamp = [

    date.getDate(),

    date.getMonth() + 1,

    date.getFullYear()

  ]

    .map((v, i) =>

      i === 2
        ? v
        : String(v).padStart(2, "0")

    )

    .join("-");

  const plan = labels[c.term]
    .replace(/\s*\/\s*/g, "-")
    .replace(/\s+/g, "_");

  return `${safe}_${plan}_${stamp}.pdf`;

}


/* ==================================
   FIXED A4 PDF GENERATION
================================== */

let busy = false;

async function createPdfBlob() {

  if (!current) {

    throw new Error(
      "Calculate a premium first."
    );

  }

  if (

    typeof html2canvas === "undefined" ||

    typeof window.jspdf === "undefined"

  ) {

    throw new Error(
      "PDF libraries are unavailable. Check index.html."
    );

  }

  fillIllustration();


  /* CREATE SEPARATE PDF CAPTURE AREA */

  const stage = document.createElement("div");

  stage.className = "pdf-capture-stage";

  const original = $("pdf-report");

  const clone = original.cloneNode(true);

  clone.removeAttribute("id");

  clone.classList.add("pdf-export");


  /* DYNAMIC POLICY HEADER */

  const planHeader = clone.querySelector(
    ".report-header-right"
  );

  if (planHeader) {

    planHeader.textContent =
      labels[current.term];

  }

  stage.appendChild(clone);

  document.body.appendChild(stage);

  try {


    /* WAIT FOR FONTS */

    if (
      document.fonts &&
      document.fonts.ready
    ) {

      await document.fonts.ready;

    }


    /* WAIT FOR IMAGES */

    const images = Array.from(
      clone.querySelectorAll("img")
    );

    await Promise.all(

      images.map(img => {

        if (typeof img.decode !== "function") {

          return Promise.resolve();

        }

        return img.decode().catch(() => {});

      })

    );


    /* WAIT FOR LAYOUT */

    await new Promise(resolve => {

      requestAnimationFrame(() => {

        requestAnimationFrame(resolve);

      });

    });


    /* GET COMPLETE REPORT DIMENSIONS */

    const captureWidth = Math.ceil(

      clone.getBoundingClientRect().width

    );

    const captureHeight = Math.ceil(

      clone.scrollHeight

    );


    /* CAPTURE REPORT WITHOUT CLIPPING */

    const canvas = await html2canvas(clone, {

      scale: 2,

      useCORS: true,

      allowTaint: false,

      backgroundColor: "#ffffff",

      logging: false,

      width: captureWidth,

      height: captureHeight,

      windowWidth: 1200,

      windowHeight: Math.max(
        captureHeight,
        1200
      ),

      scrollX: 0,

      scrollY: 0

    });


    /* CREATE CLEAN SINGLE PAGE PDF */

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({

      orientation: "portrait",

      unit: "mm",

      format: "a4",

      compress: true

    });

    const pageWidth =
      pdf.internal.pageSize.getWidth();

    const pageHeight =
      pdf.internal.pageSize.getHeight();

    const margin = 7;

    const availableWidth =
      pageWidth - margin * 2;

    const availableHeight =
      pageHeight - margin * 2;


    /* FIT FULL REPORT ON A4 */

    const ratio = Math.min(

      availableWidth / canvas.width,

      availableHeight / canvas.height

    );

    const imageWidth =
      canvas.width * ratio;

    const imageHeight =
      canvas.height * ratio;


    /* CENTER REPORT */

    const x =
      (pageWidth - imageWidth) / 2;

    const y = margin;


    /* ADD FULL IMAGE TO PDF */

    const imageData = canvas.toDataURL(

      "image/jpeg",

      0.98

    );

    pdf.addImage(

      imageData,

      "JPEG",

      x,

      y,

      imageWidth,

      imageHeight,

      undefined,

      "FAST"

    );

    return pdf.output("blob");

  } finally {


    /* REMOVE TEMPORARY CAPTURE AREA */

    stage.remove();

  }

}


/* ==================================
   PDF PROCESSING STATUS
================================== */

async function withPdf(action) {

  if (busy) return;

  busy = true;

  const status = $("pdf-status");

  status.textContent =
    "Preparing your PDF...";

  try {

    await action();

    status.textContent = "PDF ready.";

  } catch (e) {

    status.textContent =
      e.message || "PDF generation failed.";

  } finally {

    busy = false;

  }

}


/* ==================================
   DOWNLOAD PDF
================================== */

function downloadBlob(blob, filename) {

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;

  a.download = filename;

  document.body.append(a);

  a.click();

  a.remove();

  setTimeout(() => {

    URL.revokeObjectURL(url);

  }, 15000);

}

async function downloadPdf() {

  await withPdf(async () => {

    const blob = await createPdfBlob();

    downloadBlob(

      blob,

      pdfFilename()

    );

  });

}


/* ==================================
   SHARE PDF
================================== */

async function sharePdf() {

  await withPdf(async () => {

    const blob = await createPdfBlob();

    const file = new File(

      [blob],

      pdfFilename(),

      {
        type: "application/pdf"
      }

    );

    if (

      navigator.share &&

      navigator.canShare &&

      navigator.canShare({
        files: [file]
      })

    ) {

      try {

        await navigator.share({

          files: [file],

          title: "Policy Benefit Illustration"

        });

        return;

      } catch (e) {

        if (e.name === "AbortError") {

          return;

        }

      }

    }

    downloadBlob(

      blob,

      pdfFilename()

    );

    $("pdf-status").textContent =
      "Direct sharing is unavailable. PDF downloaded instead.";

  });

}


/* ==================================
   PDF BUTTON EVENTS
================================== */

$("download").addEventListener(

  "click",

  downloadPdf

);

$("download-report").addEventListener(

  "click",

  downloadPdf

);

$("share-report").addEventListener(

  "click",

  sharePdf

);

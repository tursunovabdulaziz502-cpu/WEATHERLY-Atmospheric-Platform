const hourlyData = [
  ["NOW", "partly_cloudy_day", "text-sky-400", 24, 5, 12],
  ["15:00", "sunny", "text-amber-300", 25, 0, 14],
  ["16:00", "sunny", "text-amber-300", 26, 0, 15],
  ["17:00", "cloud", "text-sky-400", 24, 5, 13],
  ["18:00", "wb_twilight", "text-orange-400", 22, 5, 11],
  ["19:00", "bedtime", "text-indigo-300", 20, 0, 10],
  ["20:00", "bedtime", "text-indigo-300", 19, 0, 8],
  ["21:00", "bedtime", "text-indigo-300", 19, 0, 8],
  ["22:00", "cloud", "text-slate-400", 18, 10, 9],
  ["23:00", "bedtime", "text-indigo-300", 18, 5, 7],
  ["00:00", "bedtime", "text-indigo-300", 17, 0, 6]
];

const dayData = [
  ["Today", "OCT 24", "partly_cloudy_day", "Partly Cloudy", 18, 27, 5, 12],
  ["Friday", "OCT 25", "sunny", "Sunny & Clear", 17, 28, 0, 10],
  ["Saturday", "OCT 26", "sunny", "Golden Sunshine", 19, 29, 0, 14],
  ["Sunday", "OCT 27", "rainy", "Afternoon Showers", 16, 24, 65, 20],
  ["Monday", "OCT 28", "rainy_light", "Light Rain", 15, 22, 40, 18],
  ["Tuesday", "OCT 29", "cloud", "Mostly Cloudy", 14, 21, 15, 12],
  ["Wednesday", "OCT 30", "sunny", "Crisp & Sunny", 15, 23, 5, 9]
];

const beaconData = [
  ["Tashkent", 36, 55, 24, "main", ""],
  ["London", 26, 45, 14, "", "#60a5fa"],
  ["New York", 33, 23, 19, "", "#60a5fa"],
  ["Tokyo", 37, 81, 22, "", "#60a5fa"],
  ["Dubai", 43, 60, 34, "", "#fbbf24"],
  ["Sydney", 75, 84, 21, "", "#60a5fa"]
];

let unit = "C";

function convert(c) {
  return unit === "C" ? c : Math.round(c * 9 / 5 + 32);
}

function updateTemps() {
  document.querySelectorAll(".temp").forEach(function (el) {
    el.textContent = convert(Number(el.dataset.c));
  });
  document.querySelectorAll(".unit").forEach(function (el) {
    el.textContent = "°" + unit;
  });
}

function temp(c) {
  return '<span class="temp" data-c="' + c + '">' + c + "</span>";
}

function renderHourly() {
  let html = "";
  hourlyData.forEach(function (h) {
    const now = h[0] === "NOW";
    html +=
      '<div class="hour' + (now ? " now" : "") + '">' +
      '<span class="time">' + h[0] + "</span>" +
      '<span class="material-symbols-outlined ' + h[2] + '">' + h[1] + "</span>" +
      '<span class="deg">' + temp(h[3]) + "°</span>" +
      '<div class="meta"><span>' + h[4] + "% precip</span><span>" + h[5] + " km/h</span></div>" +
      "</div>";
  });
  document.getElementById("hourly").innerHTML = html;
}

function renderDays() {
  let html = "";
  dayData.forEach(function (d, i) {
    const left = ((d[4] - 10) / 22) * 100;
    const width = ((d[5] - d[4]) / 22) * 100;
    html +=
      '<div class="day reveal' + (i === 0 ? " today" : "") + '">' +
      '<div><span class="name">' + d[0] + '</span><span class="date">' + d[1] + "</span></div>" +
      '<div><span class="material-symbols-outlined text-sky-400">' + d[2] + '</span><span class="cond">' + d[3] + "</span></div>" +
      '<div><span class="lo">' + temp(d[4]) + "°</span>" +
      '<div class="range"><span style="left:' + left + "%;width:" + width + '%"></span></div>' +
      '<span class="hi">' + temp(d[5]) + "°</span></div>" +
      '<div><span class="rain"><span class="material-symbols-outlined text-[16px] text-sky-400">water_drop</span>' + d[6] + "%</span>" +
      '<span class="wind">' + d[7] + " km/h</span></div>" +
      "</div>";
  });
  document.getElementById("days").innerHTML = html;
}

function renderBeacons() {
  let html = "";
  beaconData.forEach(function (b) {
    html +=
      '<div class="beacon ' + b[4] + '" style="top:' + b[1] + "%;left:" + b[2] + '%">' +
      '<i style="' + (b[5] ? "background:" + b[5] : "") + '"></i>' +
      "<b>" + b[0] + "<em>" + temp(b[3]) + '<span class="unit">°C</span></em></b></div>';
  });
  document.getElementById("beacons").innerHTML = html;
}

function setupReveal() {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 3) * 0.1 + "s";
    observer.observe(el);
  });
}

function countUp() {
  const el = document.querySelector(".hero-temp");
  const target = 24;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / 1200, 1);
    el.textContent = convert(Math.round(target * p));
    if (p < 1) {
      requestAnimationFrame(step);
    } else {
      updateTemps();
    }
  }
  requestAnimationFrame(step);
}

function setupControls() {
  document.querySelectorAll(".unit-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      unit = btn.dataset.unit;
      document.querySelectorAll(".unit-btn").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
      updateTemps();
    });
  });

  document.querySelectorAll(".layer").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".layer").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
    });
  });

  document.querySelectorAll(".round-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.getElementById("hourly").scrollBy({ left: 280 * Number(btn.dataset.dir), behavior: "smooth" });
    });
  });

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      document.getElementById("search").focus();
    }
  });
}

function hideLoader() {
  const loader = document.getElementById("loader");
  loader.classList.add("hide");
  document.body.classList.remove("loading");
  document.body.classList.add("ready");
  countUp();
}

document.body.classList.add("loading");
document.querySelectorAll(".hero .lg\\:col-span-7 > *").forEach(function (el) {
  el.classList.add("rise");
});

renderHourly();
renderDays();
renderBeacons();
setupReveal();
setupControls();

const started = Date.now();
window.addEventListener("load", function () {
  const wait = Math.max(0, 1700 - (Date.now() - started));
  setTimeout(hideLoader, wait);
});
// LiftAxis Garage Door Cost Calculator.
// Prices are LiftAxis Garage Doors' published pricing (CAD), recorded from
// liftaxisgaragedoors.com. No data is collected, stored, or sent anywhere.
var PRICES = {
  spring: {
    note: "A broken torsion spring — the door feels very heavy or won't lift. Springs are under serious tension, so this is a pro job.",
    low: null, high: 550, label: "Spring replacement"
  },
  repair: {
    note: "Most repairs — stuck or noisy doors, cables, rollers, tracks and sensors.",
    low: 150, high: 450, label: "General repair"
  },
  double: {
    note: "Standard new double door, installed. Price varies with insulation, material and style.",
    low: 1900, high: 3800, label: "New standard double door"
  },
  single: {
    note: "Price depends on size, insulation and style. Call for a free exact estimate.",
    low: null, high: null, label: "New single door"
  },
  opener: {
    note: "Opener repair or a new opener installed (LiftMaster, Chamberlain, myQ). Price depends on the model. Call for a free exact estimate.",
    low: null, high: null, label: "Opener repair / install"
  },
  panel: {
    note: "Panel replacement depends on the door model and finish. Call for a free exact estimate.",
    low: null, high: null, label: "Panel replacement"
  }
};

var currentService = "spring";

function round5(n) { return Math.round(n / 5) * 5; }
function money(n) { return "$" + n.toLocaleString("en-CA"); }

function getDiscount() {
  var checked = document.querySelector('input[name="discount"]:checked');
  return checked ? parseInt(checked.value, 10) : 0;
}

function render() {
  var p = PRICES[currentService];
  var discount = getDiscount();
  var priceEl = document.getElementById("price");
  var noteEl = document.getElementById("priceNote");
  document.getElementById("serviceNote").textContent = p.note;

  if (p.low === null && p.high === null) {
    priceEl.textContent = "Free estimate";
    noteEl.textContent = "Call us — we'll quote it free, no obligation.";
    return;
  }

  var factor = 1 - discount / 100;
  if (p.low === null) {
    priceEl.textContent = "Up to " + money(round5(p.high * factor));
  } else {
    priceEl.textContent = money(round5(p.low * factor)) + " – " + money(round5(p.high * factor));
  }
  noteEl.textContent = discount > 0
    ? "Includes your 10% discount. Final price confirmed with a free on-site estimate."
    : "Final price confirmed with a free on-site estimate.";
}

document.querySelectorAll(".services button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".services button").forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    currentService = btn.getAttribute("data-service");
    render();
  });
});

document.querySelectorAll('input[name="discount"]').forEach(function (radio) {
  radio.addEventListener("change", render);
});

render();

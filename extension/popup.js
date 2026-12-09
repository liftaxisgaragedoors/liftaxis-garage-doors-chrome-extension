// LiftAxis Garage Doors helper popup.
// No data is collected, stored, or sent anywhere. This script only handles
// the checklist UI inside the popup.
document.querySelectorAll("details").forEach(function (item) {
  item.addEventListener("toggle", function () {
    if (item.open) {
      document.querySelectorAll("details").forEach(function (other) {
        if (other !== item) other.open = false;
      });
    }
  });
});

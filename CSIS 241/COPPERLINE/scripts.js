const product = "Rotors";
const targetPerMinute = 60;
const actualPerMinute = 48;

let lineStatus = "STANDBY";
lineStatus = "RUNNING";

const efficiency = Math.round(actualPerMinute / targetPerMinute * 100);

console.log("Product:", product);
console.log("Line status:", lineStatus);
console.log("Output:", actualPerMinute, "/", targetPerMinute, "per minute");
console.log("Efficiency:", efficiency + "%");

// add your variables for accessibility & issues

const modeReadout = document.querySelector("#mode-readout");
const powerReadout = document.querySelector("#power-readout");
const modeLight = document.querySelector("#mode-light");

function setPowerMode(mode) {
  let label = "";
  let megawatts = 0;

  if (modeReadout = )
  // TODO: Use if / else if / else to set label and megawatts.
  // eco       -> "ECO MODE",        45
  // standard  -> "STANDARD MODE",   72
  // overclock -> "OVERCLOCK MODE", 112

  modeReadout.textContent = label;
  powerReadout.textContent = megawatts + " MW";
  modeLight.dataset.mode = mode;
}

document.querySelector("#eco-button").addEventListener("click", () => setPowerMode("eco"));
document.querySelector("#standard-button").addEventListener("click", () => setPowerMode("standard"));
document.querySelector("#overclock-button").addEventListener("click", () => setPowerMode("overclock"));

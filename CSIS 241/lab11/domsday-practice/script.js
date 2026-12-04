
const title = document.querySelector("#title");
const message = document.querySelector("#message");
const count = document.querySelector("#count");

let audience = 1;

function updatePage() {
  count.textContent = audience;

  if (audience === 0) {
    message.textContent = "Empty";
  } else if (audience === 3) {
    message.textContent = "Full";
  } else {
    message.textContent = "Seats available";
  }

  let seats = "";

  for (let i = 0; i < 3; i++) {
    if (i < audience) {
      seats += "●";
    } else {
      seats += "○";
    }
  }

  title.textContent = "Seats: " + seats;
}

function addPerson() {
  if (audience < 3) {
    audience++;
  }

  updatePage();
}

function removePerson() {
  if (audience > 0) {
    audience--;
  }

  updatePage();
}

document.querySelector("#action1")
  .addEventListener("click", addPerson);

document.querySelector("#action2")
  .addEventListener("click", removePerson);

updatePage();

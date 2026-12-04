let ticketsLeft = 2;
const button = document.querySelector("#reserve");
const seatStatus = document.querySelector("#status");
function ticketLabel(count) {
    if (count > 0) {
        return "Tickets left: " + count;
    }
    return "Sold out";
}
function reserveSeat() {
    if (ticketsLeft > 0) {
        ticketsLeft = ticketsLeft - 1;
    }
    seatStatus.textContent = ticketLabel(ticketsLeft);
}
button.addEventListener("click", reserveSeat);
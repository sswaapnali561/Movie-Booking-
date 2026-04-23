const MovieList = [
  { name: "Flash", price: 7 },
  { name: "Batman", price: 4 },
  { name: "Spiderman", price: 5 }
];

const selectMovie = document.querySelector(".selectMovie");

MovieList.forEach((movie) => {
  const option = document.createElement("option");
  option.textContent = movie.name;
  option.value = movie.price;

  selectMovie.appendChild(option);
});
selectMovie.addEventListener("change", function () {

  // get selected option
  const selectedOption = selectMovie.options[selectMovie.selectedIndex];

  // get name & price
  const name = selectedOption.textContent;
  const price = selectedOption.value;

  // update UI
  movieName.textContent = name;
  moviePrice.textContent = price;

});
//seat selection
const seats = document.querySelectorAll("#seatCont .seat");
let selectedSeats = [];

seats.forEach((seat) => {
  seat.addEventListener("click", function () {

    // ignore occupied
    if (this.classList.contains("occupied")) {
      return;
    }

    // toggle selection
    if (this.classList.contains("selected")) {
      this.classList.remove("selected");

      selectedSeats = selectedSeats.filter(s => s !== this);

    } else {
      this.classList.add("selected");

      selectedSeats.push(this);
    }

   updateUI();
  });
});
const totalPrice = document.getElementById("totalPrice");
const selectedSeatsHolder = document.getElementById("selectedSeatsHolder");
function updateUI() {

  // get current movie price
  const price = Number(moviePrice.textContent);

  // calculate total
  const total = selectedSeats.length * price;

  // update total price
  totalPrice.textContent = total;

  // update selected seats section
  if (selectedSeats.length === 0) {
    selectedSeatsHolder.innerHTML = "<span>No seat Selected</span>";
  } else {
    selectedSeatsHolder.textContent = selectedSeats.length + " seat(s) selected";
  }
}
//cancel and continue button
const continueBtn = document.getElementById("continueBtn");
const cancelBtn = document.getElementById("cancelBtn");
cancelBtn.addEventListener("click", function () {

  // remove selection from seats
  selectedSeats.forEach((seat) => {
    seat.classList.remove("selected");
  });

  // clear array
  selectedSeats = [];

  // reset UI
  totalPrice.textContent = 0;
  selectedSeatsHolder.innerHTML = "<span>No seat Selected</span>";
});
continueBtn.addEventListener("click", function () {

  // no seat selected
  if (selectedSeats.length === 0) {
    alert("Oops no seat Selected");
    return;
  }

  // success message
  alert("Yayy! Your Seats have been booked");

  // mark seats as occupied
  selectedSeats.forEach((seat) => {
    seat.classList.remove("selected");
    seat.classList.add("occupied");
  });

  // reset array
  selectedSeats = [];

  // reset UI
  totalPrice.textContent = 0;
  selectedSeatsHolder.innerHTML = "<span>No seat Selected</span>";
});


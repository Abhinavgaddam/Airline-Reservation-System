// Flight Data
const flights = [
  { number: 2001, route: "Hyderabad to Gujarat", charge: 1500, date: "01/08/2023", time: "10:00 AM" },
  { number: 2002, route: "Hyderabad to Goa", charge: 2500, date: "02/08/2023", time: "12:00 PM" },
  { number: 2003, route: "Hyderabad to Rajasthan", charge: 7000, date: "03/08/2023", time: "08:00 AM" },
  { number: 2004, route: "Hyderabad to Mumbai", charge: 5500, date: "04/08/2023", time: "11:00 AM" },
  { number: 2005, route: "Hyderabad to Tamilnadu", charge: 3500, date: "05/08/2023", time: "07:00 AM" },
  { number: 2006, route: "Hyderabad to USA", charge: 90000, date: "06/08/2023", time: "09:30 AM" },
  { number: 2007, route: "Hyderabad to Bangkok", charge: 50000, date: "04/08/2023", time: "01:00 PM" },
  { number: 2008, route: "Hyderabad to Switzerland", charge: 60000, date: "08/08/2023", time: "04:00 PM" },
  { number: 2009, route: "Hyderabad to Malaysia", charge: 80000, date: "04/08/2023", time: "03:35 PM" },
  { number: 2010, route: "Hyderabad to London", charge: 85000, date: "02/08/2023", time: "01:15 PM" }
];

// Elements
const loginScreen = document.getElementById("loginScreen");
const mainMenu = document.getElementById("mainMenu");
const reservationScreen = document.getElementById("reservationScreen");
const flightsScreen = document.getElementById("flightsScreen");

const loginBtn = document.getElementById("loginBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("loginError");

const btnDomestic = document.getElementById("btnDomestic");
const btnInternational = document.getElementById("btnInternational");
const btnViewFlights = document.getElementById("btnViewFlights");
const btnLogout = document.getElementById("btnLogout");

const reservationType = document.getElementById("reservationType");
const passengerNameInput = document.getElementById("passengerName");
const aadharInput = document.getElementById("aadhar");
const flightSelect = document.getElementById("flightSelect");
const confirmReservationBtn = document.getElementById("confirmReservationBtn");
const backToMenuBtn = document.getElementById("backToMenuBtn");
const reservationResult = document.getElementById("reservationResult");

const flightDetails = document.getElementById("flightDetails");
const backFromFlightsBtn = document.getElementById("backFromFlightsBtn");

// Utility to show one screen only
function showScreen(screen) {
  [loginScreen, mainMenu, reservationScreen, flightsScreen].forEach(s => {
    s.classList.remove("active");
  });
  screen.classList.add("active");
}

// Login logic
loginBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if(username === "admin" && password === "1234") {
    loginError.textContent = "";
    usernameInput.value = "";
    passwordInput.value = "";
    showScreen(mainMenu);
  } else {
    loginError.textContent = "Invalid username or password.";
  }
});

// Logout button
btnLogout.addEventListener("click", () => {
  showScreen(loginScreen);
});

// Show Domestic Reservation
btnDomestic.addEventListener("click", () => {
  openReservation("Domestic");
});

// Show International Reservation
btnInternational.addEventListener("click", () => {
  openReservation("International");
});

function openReservation(type) {
  reservationType.textContent = `Reservation - ${type}`;
  passengerNameInput.value = "";
  aadharInput.value = "";
  reservationResult.textContent = "";

  // Populate flight select with all flights
  flightSelect.innerHTML = "";
  flights.forEach(flight => {
    const option = document.createElement("option");
    option.value = flight.number;
    option.textContent = `${flight.number} - ${flight.route} (₹${flight.charge})`;
    flightSelect.appendChild(option);
  });

  showScreen(reservationScreen);
}

// View flights screen
btnViewFlights.addEventListener("click", () => {
  let detailsText = "";
  flights.forEach(flight => {
    detailsText += `Flight No: ${flight.number}\nRoute: ${flight.route}\nDate: ${flight.date}\nTime: ${flight.time}\nCharge: ₹${flight.charge}\n\n`;
  });
  flightDetails.textContent = detailsText;
  showScreen(flightsScreen);
});

// Back buttons
backToMenuBtn.addEventListener("click", () => {
  showScreen(mainMenu);
});

backFromFlightsBtn.addEventListener("click", () => {
  showScreen(mainMenu);
});

// Confirm reservation
confirmReservationBtn.addEventListener("click", () => {
  const name = passengerNameInput.value.trim();
  const aadhar = aadharInput.value.trim();
  const flightNum = parseInt(flightSelect.value);
  const flight = flights.find(f => f.number === flightNum);

  if(!name || !aadhar) {
    alert("Please enter both Passenger Name and Aadhar Number.");
    return;
  }

  if(!flight) {
    alert("Please select a valid flight.");
    return;
  }

  const ticket = 
`----- TICKET -----
Passenger: ${name}
Aadhar: ${aadhar}
Flight Number: ${flight.number}
Route: ${flight.route}
Date: ${flight.date}
Time: ${flight.time}
Charge: ₹${flight.charge}`;

  reservationResult.textContent = ticket;
});
  
// Show login screen on load
showScreen(loginScreen);

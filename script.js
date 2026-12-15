// declare constants, id

const bookTimeBtn = document.getElementById("bookTimeBtn");
const bookTimeMsg = document.getElementById("bookTimeMsg");

// write a function

function bookTime() {
  bookTimeMsg.textContent =
    "Thank you! A trainer will contact you to confirm your intro time.";
  bookTimeBtn.disabled = true; // stops repeated clicks
  bookTimeBtn.textContent = "Booked";
}

// possible link to html, call bookTime function here

bookTimeBtn.addEventListener("click", bookTime);

//another function for timetable for grouptime
const seeTimeBtn = document.getElementById("seeTimeBtn");
const seeTimeMsg = document.getElementById("seeTimeMsg");

function seeTime() {
  seeTimeMsg.textContent = "Mon and Wedn, Kl.18-19, door closes at 18:05";
  seeTimeBtn.disabled = true; // stops repeated clicks
  seeTimeBtn.textContent = "Note the time";
}
seeTimeBtn.addEventListener("click", seeTime);

//another function for becoming a member

const beMemberBtn = document.getElementById("beMemberBtn");
const beMemberMsg = document.getElementById("beMemberMsg");

function beMember() {
  beMemberMsg.textContent = "Login with your Bank-ID";
  beMemberBtn.disabled = true; // stops repeated clicks
  beMemberBtn.textContent = "Membership";
}
beMemberBtn.addEventListener("click", beMember);

// another function for finding centers

const centerBtn = document.getElementById("centerBtn");
const centerMsg = document.getElementById("centerMsg");

function findcenter() {
  centerMsg.textContent = "Under Construction! We will be back soon!";
  centerBtn.disabled = true; // stops repeated clicks
  centerBtn.textContent = "Centers";
}
centerBtn.addEventListener("click", findcenter);

const form = document.querySelector("form");
const successMessage = document.querySelector("#success-message");
const appointmentDetails = document.querySelector("#appointment-details");
const latestAppointment = document.querySelector("#latest-appointment");

form.addEventListener("submit", function(event) {
  event.preventDefault();
   const time = document.querySelector("#time").value;
if (time < "09:00" || time > "19:00") {
  successMessage.textContent =
    "Please select a time between 9:00 AM and 7:00 PM.";

  return;
}
  const name = document.querySelector("#name").value;

  const service = document.querySelector("#service");
  const serviceName = service.options[service.selectedIndex].text;

  const date = document.querySelector("#date").value;

  const formattedDate = new Date(date + "T00:00:00").toLocaleDateString(
    "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric"
    }
  );
const selectedDate = new Date(date + "T00:00:00");
const today = new Date();

today.setHours(0, 0, 0, 0);
const day = selectedDate.getDay();
console.log("Selected date:", date);
console.log("Day number:", day);
console.log("Selected time:", time);
if (day === 0 && (time < "10:00" || time > "16:00")) {
  successMessage.textContent =
    "Sunday appointments must be between 10:00 AM and 4:00 PM.";

  return;
}
if (selectedDate < today) {
  successMessage.textContent =
    "Please select today or a future date.";

  return;
}
  const formattedTime = new Date(
    "1970-01-01T" + time
  ).toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit"
    }
  );

  successMessage.textContent =
    "Thanks, " + name + "! Your request for " + serviceName +
    " on " + formattedDate + " at " + formattedTime +
    " has been saved as a booking request!";

  localStorage.setItem("appointmentName", name);
  localStorage.setItem("appointmentService", serviceName);
  localStorage.setItem("appointmentDate", formattedDate);
  localStorage.setItem("appointmentTime", formattedTime);

  form.reset();

  appointmentDetails.textContent =
    name + " requested " + serviceName +
    " on " + formattedDate +
    " at " + formattedTime + ".";

  latestAppointment.style.display = "block";
});

const savedName = localStorage.getItem("appointmentName");
const savedService = localStorage.getItem("appointmentService");
const savedDate = localStorage.getItem("appointmentDate");
const savedTime = localStorage.getItem("appointmentTime");

if (savedName) {
  latestAppointment.style.display = "block";

  appointmentDetails.textContent =
    savedName + " requested " + savedService +
    " on " + savedDate +
    " at " + savedTime + ".";
}

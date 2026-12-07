// Get today's date
var today = new Date().toISOString().split("T")[0];

// Set minimum booking dates
document.getElementById("checkin").min = today;
document.getElementById("checkout").min = today;

// Update checkout date when check-in changes
document.getElementById("checkin").addEventListener("change", function () {
    var checkout = document.getElementById("checkout");

    checkout.min = this.value;

    if (checkout.value && checkout.value <= this.value) {
        checkout.value = "";
    }
});

// Handle booking form submission
document.getElementById("bookingForm").addEventListener("submit", function (event) {
    event.preventDefault();

// Validate guest name
var fullname = document.getElementById("fullname").value.trim();

if (fullname.length < 3) {
    alert("Please enter a name with at least 3 characters.");
    return;
}

// Validate phone number
var phone = document.getElementById("phone").value.trim();

var phonePattern = /^[0-9+\s()-]{7,20}$/;

if (!phonePattern.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
}


    var checkin = document.getElementById("checkin").value;
    var checkout = document.getElementById("checkout").value;

    // Validate booking dates
    if (checkout <= checkin) {
        alert("Check-out date must be after check-in date.");
        return;
    }

    // Collect booking information
    var booking = {
        name: document.getElementById("fullname").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        checkin: checkin,
        checkout: checkout,
        guests: document.getElementById("guests").value,
        room: document.getElementById("room").value,
        requests: document.getElementById("requests").value.trim(),
        bookingDate: new Date().toLocaleString()
    };

    // Get existing bookings
    var bookings = JSON.parse(localStorage.getItem("hotelsphereBookings")) || [];

    // Add new booking
    bookings.push(booking);

    // Save bookings in localStorage
    localStorage.setItem("hotelsphereBookings", JSON.stringify(bookings));

    alert("Your booking has been saved successfully!");

// Generate PDF booking confirmation
const { jsPDF } = window.jspdf;
const doc = new jsPDF();

// Create a booking reference
var reference = "HS-" + Date.now();

// HotelSphere heading
doc.setFontSize(24);
doc.setTextColor(150, 112, 68);
doc.text("HotelSphere", 105, 25, { align: "center" });

doc.setFontSize(16);
doc.setTextColor(50, 50, 50);
doc.text("Booking Request Confirmation", 105, 38, {
    align: "center"
});

// Divider
doc.setDrawColor(150, 112, 68);
doc.line(20, 45, 190, 45);

// Booking reference
doc.setFontSize(11);
doc.text("Booking Reference: " + reference, 20, 58);

// Guest details
doc.setFontSize(14);
doc.setTextColor(150, 112, 68);
doc.text("Guest Information", 20, 72);

doc.setFontSize(11);
doc.setTextColor(50, 50, 50);
doc.text("Full Name: " + booking.name, 20, 83);
doc.text("Email: " + booking.email, 20, 92);
doc.text("Phone: " + booking.phone, 20, 101);

// Reservation details
doc.setFontSize(14);
doc.setTextColor(150, 112, 68);
doc.text("Reservation Details", 20, 117);

doc.setFontSize(11);
doc.setTextColor(50, 50, 50);
doc.text("Check-in: " + booking.checkin, 20, 128);
doc.text("Check-out: " + booking.checkout, 20, 137);
doc.text("Number of Guests: " + booking.guests, 20, 146);
doc.text("Room Type: " + booking.room, 20, 155);

// Special requests
doc.setFontSize(14);
doc.setTextColor(150, 112, 68);
doc.text("Special Requests", 20, 171);

doc.setFontSize(11);
doc.setTextColor(50, 50, 50);

var requests = booking.requests || "None";
var requestLines = doc.splitTextToSize(requests, 170);
doc.text(requestLines, 20, 181);

// Footer
doc.setFontSize(10);
doc.setTextColor(100, 100, 100);
doc.text(
    "Thank you for choosing HotelSphere!",
    105, 270,
    { align: "center" }
);

doc.text(
    "This document confirms receipt of your booking request.",
    105, 278,
    { align: "center" }
);

// Automatically download the PDF
doc.save("HotelSphere-Booking-" + reference + ".pdf");

    // Reset the form
    this.reset();

    document.getElementById("checkin").min = today;
    document.getElementById("checkout").min = today;
});
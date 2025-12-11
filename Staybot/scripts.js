// --------------------------- ROOM DATA ----------------------------
const rooms = [
  {
    name: "Single Room",
    type: "Single",
    price: 1200,
    img: "https://www.bing.com/th/id/OIP.e74cKhVPLkKBfmsVuFBh3gHaE8?w=239&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1"
  },
  {
    name: "Deluxe Room",
    type: "Deluxe",
    price: 2500,
    img: "https://www.bing.com/th/id/OIP.pT-e0SfSOJYc1E8_81H2pQHaE-?w=241&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1"
  },
  {
    name: "Suite Room",
    type: "Suite",
    price: 4200,
    img: "https://www.bing.com/th/id/OIP.hnC9m3mVPTuskjKr0UzLnQHaE8?w=240&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1"
  }
];

// --------------------------- LOAD ROOMS ---------------------------
function loadRooms() {
  const roomList = document.getElementById("roomList");

  rooms.forEach(r => {
    const div = document.createElement("div");
    div.className = "room";
    div.innerHTML = `
      <img src="${r.img}">
      <h3>${r.name}</h3>
      <p>Type: ${r.type}</p>
      <p>Price: ₹${r.price}</p>
      <button onclick="saveWishlist('${r.name}','${r.type}',${r.price},'${r.img}')">❤ Save</button>
      <a href="booking.html"><button>Book Now</button></a>
    `;
    roomList.appendChild(div);
  });
}

// --------------------------- WISHLIST LOGIC ---------------------------
function saveWishlist(name, type, price, img) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlist.push({ name, type, price, img });
  localStorage.setItem("wishlist", JSON.stringify(wishlist));

  loadWishlist();
  alert("Room added to wishlist!");
}

function loadWishlist() {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  let container = document.getElementById("wishlistContainer");
  if (!container) return;

  container.innerHTML = "";

  if (wishlist.length === 0) {
    container.innerHTML = "<p>No saved rooms yet.</p>";
    return;
  }

  wishlist.forEach((r, i) => {
    const div = document.createElement("div");
    div.className = "wishlist-item";
    div.innerHTML = `
      <img src="${r.img}">
      <h3>${r.name}</h3>
      <p>Type: ${r.type}</p>
      <p>Price: ₹${r.price}</p>
      <button onclick="removeWishlist(${i})">Remove</button>
      <a href="booking.html"><button>Book Now</button></a>
    `;
    container.appendChild(div);
  });
}

function removeWishlist(i) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlist.splice(i, 1);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  loadWishlist();
}

// --------------------------- BOOKING FORM ---------------------------
const form = document.getElementById("bookingForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const data = {
      name: form[0].value,
      phone: form[1].value,
      email: form[2].value,
      roomType: form[3].value,
      checkIn: form[4].value,
      checkOut: form[5].value
    };

    bookings.push(data);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking successful!");
    form.reset();
  });
}

// --------------------------- ADMIN – BOOKING REQUESTS ---------------------------
function loadBookingRequests() {
  let bookingList = JSON.parse(localStorage.getItem("bookings")) || [];
  const container = document.getElementById("bookingContainer");

  if (!container) return;

  container.innerHTML = "";

  if (bookingList.length === 0) {
    container.innerHTML = "<p>No booking requests yet.</p>";
    return;
  }

  bookingList.forEach((b, index) => {
    const div = document.createElement("div");
    div.className = "booking-item";

    div.innerHTML = `
      <h3>${b.roomType}</h3>
      <p><strong>Name:</strong> ${b.name}</p>
      <p><strong>Phone:</strong> ${b.phone}</p>
      <p><strong>Email:</strong> ${b.email}</p>
      <p><strong>Check-in:</strong> ${b.checkIn}</p>
      <p><strong>Check-out:</strong> ${b.checkOut}</p>
      <button onclick="deleteBooking(${index})">Delete</button>
    `;

    container.appendChild(div);
  });
}

function deleteBooking(i) {
  let bookingList = JSON.parse(localStorage.getItem("bookings")) || [];
  bookingList.splice(i, 1);
  localStorage.setItem("bookings", JSON.stringify(bookingList));
  loadBookingRequests();
}
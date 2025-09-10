function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToBottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

document.addEventListener("DOMContentLoaded", function () {
    const overlay = document.querySelector("[data-overlay]");
    const navbar = document.querySelector("[data-navbar]");
    const navToggleBtn = document.querySelector("[data-nav-toggle-btn]");
    const navbarLinks = document.querySelectorAll("[data-nav-link]");

    function navToggleFunc() {
      navToggleBtn.classList.toggle("active");
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    }

    navToggleBtn.addEventListener("click", navToggleFunc);
    overlay.addEventListener("click", navToggleFunc);

    navbarLinks.forEach(link => {
      link.addEventListener("click", navToggleFunc);
    });
  });


 

function handleDateChange(event) {
    console.log("Selected Date:", event.target.value);
  }

  function handleTimeChange(type, value) {
    document.getElementById(`${type}Display`).textContent = convertTo12HourFormat(value);
  }

  function handleGuestsChange(value) {
    document.getElementById('guestsDisplay').textContent = value;
  }

  function handlePromoApply() {
    document.getElementById('promoAppliedMessage').style.display = 'block';
  }

  function convertTo12HourFormat(hour) {
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const twelveHour = hour % 12 || 12;
    return `${twelveHour}:00 ${suffix}`;
  }


  document.getElementById("availabilityForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent normal form submission
    
    const name = document.getElementById("yachtName").value;
    const mobileNumber = document.getElementById("mobileNumber").value;
    const date = document.getElementById("rideDate").value;

    if (!name || !mobileNumber || !date) {
        alert("Please fill in all fields.");
        return;
    }

    const message = `Yacht / Boat Name: ${name}%0A
                     Mobile Number: ${mobileNumber}%0A
                     Date of Ride: ${date}`;

    const whatsappUrl = `https://wa.me/971545619773?text=${message}`;
    
    window.open(whatsappUrl, "_blank"); // Open WhatsApp in a new tab
});


document.getElementById('reservationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const fullName = document.getElementById('full-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const preferredDate = document.getElementById('preferred-date').value;
    const guests = document.getElementById('guests').value;

    const message = `New Reservation Request:\n\nFull Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nPreferred Date: ${preferredDate}\nNumber of Guests: ${guests}`;

    const whatsappLink = `https://wa.me/971545619773/?text=${encodeURIComponent(message)}`;
    window.location.href = whatsappLink;
});


function openPopup(pageURL) {
    const popup = document.getElementById("popup");
    const popupFrame = document.getElementById("popupFrame");

    popupFrame.src = pageURL;
    popup.classList.remove("hide"); // Remove 'hide' class to reset animation
    popup.classList.add("show"); // Add 'show' class to trigger animation
}

function closePopup() {
    const popup = document.getElementById("popup");

    popup.classList.remove("show"); // Remove 'show' class to trigger closing animation
    popup.classList.add("hide"); // Add 'hide' class for reverse animation

    // Wait for animation to finish before resetting visibility
    setTimeout(() => {
        popup.classList.remove("hide"); // Ensure it's reusable
        
        document.getElementById("popupFrame").src = "";
    }, 300); // Wait 500ms for animation to finish
}


document.querySelector(".navbar-link").addEventListener("click", function () {
    console.log('Hi')
document.querySelector(".scroll-arrows").style.display = "none";
 });


 // globe popup

 document.getElementById('globe-icon').addEventListener('click', function(event) {
  const popup = document.getElementById('globe-popup');
  const rect = event.target.getBoundingClientRect();



  if (popup.classList.contains('show')) {
      popup.classList.remove('show');
      setTimeout(() => {
          popup.style.display = 'none'; 
      }, 300); 
  } else {
      popup.style.display = 'block';
      setTimeout(() => {
          popup.classList.add('show');
      }, 0); 
  }
});


document.addEventListener('click', function(event) {
  const popup = document.getElementById('globe-popup');
  const button = document.getElementById('globe-button');
  if (!button.contains(event.target) && !popup.contains(event.target)) {
      if (popup.classList.contains('show')) {
          popup.classList.remove('show');
          setTimeout(() => {
              popup.style.display = 'none'; 
          }, 300);
      }
  }
});

function changeImage(src, alt) {
  const currentImage = document.getElementById("current-image");
  currentImage.src = src;
  currentImage.alt = alt;
}

function changeImage(src, alt) {
  const mainImage = document.getElementById("mainImage");
  mainImage.src = src;
  mainImage.alt = alt;
}

function openModal(modalId) {
  document.getElementById(modalId).style.display = "block";
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";}

function toggleDatePicker() {
  const datePickerBox = document.getElementById('datePickerBox');
  datePickerBox.style.display = datePickerBox.style.display === 'none' ? 'block' : 'none';
}

function handleDateChange(event) {
  const selectedDate = document.getElementById('selectedDate');
  selectedDate.textContent = new Date(event.target.value).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  document.getElementById('yachtDate').textContent = new Date(event.target.value).toLocaleDateString();
}

function handleTimeChange(type, value) {
  const displayElement = document.getElementById(`${type}Display`);
  displayElement.textContent = convertTo12HourFormat(value);
}

function handleGuestsChange(value) {
  document.getElementById('guestsDisplay').textContent = value;
}

function handlePromoChange(value) {
  // Handle promo code input change
}

function handlePromoApply() {
  const promoAppliedMessage = document.getElementById('promoAppliedMessage');
  promoAppliedMessage.style.display = 'block';
}

function convertTo12HourFormat(hour) {
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const twelveHour = hour % 12 || 12;
  return `${twelveHour}:00 ${suffix}`;
}


document.getElementById('globe-icon').addEventListener('click', function(event) {
  const popup = document.getElementById('globe-popup');

  if (popup.classList.contains('show')) {
      popup.classList.remove('show');
      setTimeout(() => {
          popup.style.display = 'none'; 
      }, 300); 
  } else {
      popup.style.display = 'block';
      setTimeout(() => {
          popup.classList.add('show');
      }, 0); 
  }
});

document.addEventListener('click', function(event) {
  const popup = document.getElementById('globe-popup');
  const button = document.getElementById('globe-icon'); // Fixed ID reference

  if (!button.contains(event.target) && !popup.contains(event.target)) {
      if (popup.classList.contains('show')) {
          popup.classList.remove('show');
          setTimeout(() => {
              popup.style.display = 'none'; 
          }, 300);
      }
  }
});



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


  document.getElementById('reservationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const preferredDate = document.getElementById('preferredDate').value;
    const guests = document.getElementById('guests').value;

    // Create the WhatsApp message
    const whatsappMessage = `Hello,\n\nFull Name: ${fullName}\nEmail Address: ${email}\nPhone Number: ${phone}\nPreferred Date: ${preferredDate}\nNumber of Guests: ${guests}`;

    // Encode the message for the URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Specify the recipient phone number (replace with the desired number)
    const recipientNumber = '971545619773'; // UAE number without the '+'

    // Create the WhatsApp URL with the recipient number
    const whatsappURL = `https://wa.me/${recipientNumber}?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.location.href = whatsappURL;
}); 



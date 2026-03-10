document.addEventListener("DOMContentLoaded", () => {
    // Handling the Submit Query Form
    const queryForm = document.getElementById("queryForm");
    if (queryForm) {
        queryForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Prevent page refresh
            
            // Basic validation check (though 'required' attribute handles most of it)
            if (queryForm.checkValidity()) {
                const messageBox = document.getElementById("querySuccessMessage");
                
                // Show success message
                messageBox.classList.remove("hidden");
                
                // Reset form fields
                queryForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    messageBox.classList.add("hidden");
                }, 5000);
            }
        });
    }

    // Handling the Contact Form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();
            
            if (contactForm.checkValidity()) {
                const messageBox = document.getElementById("contactSuccessMessage");
                
                // Show success message
                messageBox.classList.remove("hidden");
                
                // Reset form fields
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    messageBox.classList.add("hidden");
                }, 5000);
            }
        });
    }
});

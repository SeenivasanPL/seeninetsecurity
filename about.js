
    document.addEventListener('DOMContentLoaded', function() {
    const whoareuPopup = document.getElementById('whoareu-popup');
    const whoareuBio = document.getElementById('whoareu-bio');
    const closeWhoAreUPopup = document.getElementById('close-whoareu-popup');

    // Automatically show the popup when the about.html page is loaded
    showWhoAreUPopup();

    // Close the popup when the user clicks the 'Close' button
    closeWhoAreUPopup.addEventListener('click', function() {
        whoareuPopup.classList.remove('whoareu-popup-active');
    });

    // Function to show the whoareu popup with typing effect
    function showWhoAreUPopup() {
        // Clear any existing bio text
        whoareuBio.innerHTML = '';
        
        // Show the popup
        whoareuPopup.classList.add('whoareu-popup-active');

        // Text to be displayed with typing effect
        const bioText = `
        OPEN SOURCE NETWORK & SECURITY SOLUTIONS  
       
       Open Source Network and Security Solutions is a team of passionate network and security professionals specializing in firewalls, switches, access points, and routing solutions.

We are a group of 5+ experienced network & security engineers, each currently working with different organizations. Together, we bring real-world enterprise experience into every project we deliver.

Instead of building a costly office setup, we chose a smart, customer-first model—delivering high-quality network security solutions at affordable pricing, without compromising on technical standards. 
        `;

        // Call function to type out the bio text slowly
        typeTextSlowly("whoareu-bio", bioText, 50);
    }

   



    // Function to type text slowly in the popup
    function typeTextSlowly(elementId, text, speed) {
        let i = 0;
        const element = document.getElementById(elementId);
        function typeWriter() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);  // Control the typing speed
            }
        }
        typeWriter();
    }
  });
  setTimeout(function() {
    showWhoAreUPopup();
}, 2000); // 2000ms = 2 seconds delay



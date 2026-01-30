document.addEventListener("DOMContentLoaded", function () 
{
    welcomeUser();
    contactFormHandler();
    initMobileMenu();

});

function welcomeUser() {
    const welcomeText = document.getElementById("welcome-speech");
    if (welcomeText) {
        let userName = prompt("Selamat datang! Siapa nama Anda?", "Guest");
        if (!userName) userName = "Guest";
        
        welcomeText.innerText = `Halo, ${userName}! Selamat datang di Bakpia Yusfa.`;
    }
}

function contactFormHandler() {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); 

            const nameValue = document.getElementById("name").value.trim();
            const emailValue = document.getElementById("email").value.trim();
            const messageValue = document.getElementById("message").value.trim();

            const errName = document.getElementById("error-name");
            const errEmail = document.getElementById("error-email");
            const errMessage = document.getElementById("error-message");
            
            const resultBox = document.getElementById("result-container");
            const resName = document.getElementById("res-name");
            const resMessage = document.getElementById("res-message");

            let isValid = true;

            // 1. Cek Nama
            if (nameValue === "") { 
                errName.classList.remove("hidden"); 
                isValid = false; 
            } else { 
                errName.classList.add("hidden"); 
            }

            // 2. Cek Email
            if (emailValue === "" || !emailValue.includes("@")) { 
                errEmail.classList.remove("hidden"); 
                isValid = false; 
            } else { 
                errEmail.classList.add("hidden"); 
            }

            // 3. Cek Pesan
            if (messageValue === "") { 
                errMessage.classList.remove("hidden"); 
                isValid = false; 
            } else { 
                errMessage.classList.add("hidden"); 
            }

            if (isValid) {
                // 1. Isi data ke kotak hasil
                resName.innerText = nameValue;
                resMessage.innerText = messageValue;

                // 2. Munculkan kotak hasil 
                resultBox.classList.remove("hidden");

                // 3. Reset form jadi kosong lagi
                contactForm.reset();

                // 4. Scroll ke hasil agar terlihat
                resultBox.scrollIntoView({ behavior: 'smooth' });
                
                // 5. Alert browser
                alert("Pesan berhasil dikirim!");
            }
        });
    }
}

function initMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
}


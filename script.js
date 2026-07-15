        function validateUser(name, age) {
            if (name.trim() === "") {
                throw new Error("Identification required. Name is empty."); 
            }
            if (!age || isNaN(age)) {
                throw new Error("Age parameter missing or invalid.");
            }
            if (age < 18) {
                throw new Error("Access denied. Must be 18 or older.");
            }
            return true; 
        }

        const form = document.getElementById('signupForm');
        const messageBox = document.getElementById('message');

        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const currentName = document.getElementById('username').value;
            const currentAge = parseInt(document.getElementById('age').value, 10);

            try {
                validateUser(currentName, currentAge);
                
                messageBox.textContent = `Welcome to the grid, ${currentName}.`;
                messageBox.className = "success";
                form.reset(); 

            } catch (error) {
                messageBox.textContent = error.message;
                messageBox.className = "error";
            }
        });
    
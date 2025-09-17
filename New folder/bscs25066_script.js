  function checkStock(product, isInStock) {
            if (isInStock) {
                alert(product + " is available for purchase!");
            } else {
                alert(product + " is currently out of stock.");
            }
        }

        function validateLogin() {
            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();

            if (username === "" || password === "") {
                showAlert("Login is necessary. Please enter both username and password.");
                return false;
            }
            else{
                showAlert("YOUR ACCOUNT IS LOGGED IN")
            }
            return true; 
        }

        function showAlert(message) {
            document.getElementById("alertMessage").textContent = message;
            document.getElementById("customAlert").style.display = "block";
        }

        function closeAlert() {
            document.getElementById("customAlert").style.display = "none";
        }

        window.onload = function() {
            alert("Welcome to DesiDelights!");
        };

        function sendMessage() {
            const inputField = document.getElementById("user-input");
            const input = inputField.value.trim().toLowerCase();
            const chatLog = document.getElementById("chat-log");

            if (input === "") return; 

            let userMsg = document.createElement("p");
            userMsg.textContent = "You: " + inputField.value.trim();
            userMsg.className = "user-message";
            chatLog.appendChild(userMsg);

            let botReply = getBotResponse(input);

            let botMsg = document.createElement("p");
            botMsg.textContent = "Bot: " + botReply;
            botMsg.className = "bot-message";
            chatLog.appendChild(botMsg);


            inputField.value = "";

            chatLog.scrollTop = chatLog.scrollHeight;
        }

        function getBotResponse(input) {
            if (input.includes("hello") || input.includes("hi")) {
                return "Hello! How can I help you today?";
            } else if (input.includes("price")) {
                return "Our products range from PKR 100 to PKR 800.";
            } else if (input.includes("location")) {
                return "We are located in Karachi, Pakistan.";
            } else if (input.includes("contact")) {
                return "You can contact us at +92 300 1234567 or info@desidelights.com.";
            } else {
                return "Sorry, I didn't understand that. Can you please rephrase?";
            }
        }
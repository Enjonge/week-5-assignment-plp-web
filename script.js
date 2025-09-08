        // State variables
        let currentBusiness = null;
        let currentStep = 0;
        
        // Business-specific questions
        const questions = {
            water: [
                "Are you interested in our home delivery service?",
                "Would you like to know about our purification process?",
                "Do you need commercial quantities (over 100 bottles)?",
                "Are you interested in our subscription model?",
                "Would you like a representative to contact you?"
            ],
            cereal: [
                "Are you looking for breakfast cereals?",
                "Are you interested in bulk purchasing?",
                "Would you like nutritional information?",
                "Are you a retailer interested in carrying our products?",
                "Would you like to receive our product catalog?"
            ],
            grains: [
                "Are you looking for whole grain products?",
                "Do you need industrial quantities?",
                "Are you interested in organic options?",
                "Would you like samples before ordering?",
                "Are you a food manufacturer looking for ingredients?"
            ]
        };
        
        // Business-specific responses
        const responses = {
            water: {
                yes: [
                    "Great! We offer free home delivery within the city limits.",
                    "Our 7-step purification process ensures 99.9% purity. We use reverse osmosis and UV treatment.",
                    "We offer discounted rates for commercial orders. Our sales team will contact you.",
                    "Our subscription offers 15% savings with flexible delivery schedules.",
                    "Perfect! Our representative will contact you within 24 hours."
                ],
                no: [
                    "No problem! You can always pick up from our distribution centers.",
                    "That's fine. Let us know if you change your mind.",
                    "Understood. We serve individual customers as well.",
                    "No problem. We have one-time purchase options available.",
                    "No problem. Feel free to contact us if you have any questions."
                ]
            },
            cereal: {
                yes: [
                    "We have a wide variety of healthy breakfast options!",
                    "We offer significant discounts for bulk orders.",
                    "All our cereals are high in fiber and fortified with vitamins.",
                    "We offer attractive margins for retailers. Let us connect you with our sales team.",
                    "We'll email our catalog with our full product range immediately."
                ],
                no: [
                    "We also specialize in specialty grains and milling products.",
                    "We have consumer packages available in most supermarkets.",
                    "No problem. Our products meet all FDA nutritional standards.",
                    "No problem. Our products are available in most retail stores.",
                    "No problem. You can always visit our website for product information."
                ]
            },
            grains: {
                yes: [
                    "We specialize in whole grain products that retain nutritional value.",
                    "We can handle large industrial orders with customized packaging.",
                    "We have USDA certified organic options available.",
                    "We'd be happy to send you samples of our premium grains.",
                    "We supply to many food manufacturers with consistent quality products."
                ],
                no: [
                    "We also offer processed grains and flour products.",
                    "We have consumer packages available in various sizes.",
                    "We have conventional options that are equally high quality.",
                    "No problem. We have confidence in our product quality.",
                    "No problem. We also serve individual customers and small businesses."
                ]
            }
        };
        
        // Product pricing
        const productPrices = {
            water: 5.00,
            cereal: 100.00,
            grains: 20.00
        };
        
        // DOM elements
        const questionElement = document.getElementById('question');
        const resultElement = document.getElementById('result');
        const consoleOutput = document.getElementById('consoleOutput');
        const yesBtn = document.getElementById('yesBtn');
        const noBtn = document.getElementById('noBtn');
        
        // Function to log to console
        function logToConsole(message) {
            consoleOutput.innerHTML += `\n${message}`;
            console.log(message);
            // Auto-scroll to bottom
            consoleOutput.scrollTop = consoleOutput.scrollHeight;
        }
        
        // Function to select a business
        function selectBusiness(business) {
            currentBusiness = business;
            currentStep = 0;
            
            // Enable buttons
            yesBtn.disabled = false;
            noBtn.disabled = false;
            
            // Update UI
            questionElement.textContent = questions[business][currentStep];
            resultElement.textContent = "Please respond Yes or No to the question above.";
            
            // Log to console
            const businessNames = {
                water: "Purified Drinking Water",
                cereal: "Cereal Milling",
                grains: "Grain Milling"
            };
            logToConsole(`Customer selected: ${businessNames[business]}`);
            logToConsole(`Question: ${questions[business][currentStep]}`);
        }
        
        // Function to handle user response
        function handleResponse(response) {
            if (!currentBusiness) return;
            
            // Get response text
            const responseText = response ? 
                responses[currentBusiness].yes[currentStep] : 
                responses[currentBusiness].no[currentStep];
                
            // Update result
            resultElement.innerHTML = `
                <strong>${response ? 'Yes' : 'No'}</strong>: ${responseText}
            `;
            
            // Log to console
            logToConsole(`Customer answered: ${response ? 'Yes' : 'No'}`);
            logToConsole(`System response: ${responseText}`);
            
            // Move to next question or conclude
            currentStep++;
            if (currentStep < questions[currentBusiness].length) {
                // Next question
                setTimeout(() => {
                    questionElement.textContent = questions[currentBusiness][currentStep];
                    resultElement.textContent = "Please respond Yes or No to the question above.";
                    logToConsole(`Question: ${questions[currentBusiness][currentStep]}`);
                }, 2500);
            } else {
                // Conclude interaction
                setTimeout(() => {
                    questionElement.textContent = "Thank you for your responses! Is there anything else we can help you with?";
                    resultElement.innerHTML = "<strong>We appreciate your interest in Bribel Holdings!</strong> Our team will follow up based on your responses.";
                    logToConsole("Interaction completed. Customer provided with follow-up information.");
                    
                    // Reset after a delay
                    setTimeout(() => {
                        currentBusiness = null;
                        currentStep = 0;
                        questionElement.textContent = "Welcome to Bribel Holdings! Please select a business to get started.";
                        resultElement.textContent = "Your interaction results will appear here...";
                        yesBtn.disabled = true;
                        noBtn.disabled = true;
                        logToConsole("System reset. Ready for new customer interaction.");
                    }, 5000);
                }, 2500);
            }
        }
        
        // CUSTOM FUNCTIONS
        
        /**
         * Calculate order total based on quantity and selected product
         * @param {number} quantity - The quantity of products
         * @param {string} productType - The type of product ('water', 'cereal', 'grains')
         * @returns {object} An object containing subtotal, tax, and total
         */
        function calculateOrderTotal(quantity, productType) {
            const price = productPrices[productType];
            const subtotal = quantity * price;
            const tax = subtotal * 0.08; // 8% tax
            const total = subtotal + tax;
            
            return {
                subtotal: formatCurrency(subtotal),
                tax: formatCurrency(tax),
                total: formatCurrency(total)
            };
        }
        
        /**
         * Format a number as currency
         * @param {number} amount - The amount to format
         * @returns {string} Formatted currency string
         */
        function formatCurrency(amount) {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'Ksh'
            }).format(amount);
        }
        
        /**
         * Format a string to title case
         * @param {string} str - The string to format
         * @returns {string} Title-cased string
         */
        function toTitleCase(str) {
            return str.replace(/\w\S*/g, function(txt) {
                return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
            });
        }
        
        /**
         * Toggle the visibility of the customer information form
         */
        function toggleCustomerInfo() {
            const form = document.getElementById('customerInfoForm');
            if (form.style.display === 'none') {
                form.style.display = 'block';
                logToConsole("Customer information form displayed");
            } else {
                form.style.display = 'none';
                logToConsole("Customer information form hidden");
            }
        }
        
        /**
         * Save customer information and display a formatted confirmation
         */
        function saveCustomerInfo() {
            const name = document.getElementById('customerName').value;
            const email = document.getElementById('customerEmail').value;
            
            if (name && email) {
                const formattedName = toTitleCase(name.trim());
                const formattedEmail = email.toLowerCase().trim();
                
                resultElement.innerHTML = `
                    <strong>Customer Information Saved:</strong><br>
                    Name: ${formattedName}<br>
                    Email: ${formattedEmail}<br>
                    <em>Thank you for providing your information!</em>
                `;
                
                logToConsole(`Customer information saved: ${formattedName} (${formattedEmail})`);
                
                // Hide the form after saving
                document.getElementById('customerInfoForm').style.display = 'none';
            } else {
                alert("Please enter both name and email address");
            }
        }
        
        /**
         * Calculate and display order details
         */
        function calculateOrder() {
            if (!currentBusiness) {
                alert("Please select a business first");
                return;
            }
            
            const quantity = parseInt(document.getElementById('quantity').value) || 1;
            const calculation = calculateOrderTotal(quantity, currentBusiness);
            
            const businessNames = {
                water: "Water Bottles",
                cereal: "Cereal Boxes",
                grains: "Grain Bags"
            };
            
            document.getElementById('calculationResult').innerHTML = `
                <strong>Order Calculation for ${quantity} ${businessNames[currentBusiness]}:</strong><br>
                Subtotal: ${calculation.subtotal}<br>
                Tax (8%): ${calculation.tax}<br>
                <strong>Total: ${calculation.total}</strong>
            `;
            
            logToConsole(`Order calculated: ${quantity} ${businessNames[currentBusiness]} - Total: ${calculation.total}`);
        }
        
        // Initialize console
        logToConsole("Bribel Holdings Customer Interaction System initialized");
        logToConsole("Custom functions loaded: calculateOrderTotal, formatCurrency, toTitleCase, toggleCustomerInfo, saveCustomerInfo, calculateOrder");
    
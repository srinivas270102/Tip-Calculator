document.addEventListener('DOMContentLoaded', function() {
    const billAmountElement = document.getElementById("billAmount");
    const percentageTipElement = document.getElementById("percentageTip");
    const tipAmountElement = document.getElementById("tipAmount");
    const totalAmountElement = document.getElementById("totalAmount");
    const errorMessageElement = document.getElementById("errorMessage");
    const calculateButton = document.getElementById("calculateButton");

    calculateButton.addEventListener('click', calculateBill);

    function calculateBill() {
        // Reset error message
        errorMessageElement.textContent = "";
        
        // Get values and trim whitespace
        const billAmountValue = billAmountElement.value.trim();
        const percentageTipValue = percentageTipElement.value.trim();

        // Validation
        if (billAmountValue === "" || isNaN(billAmountValue) || parseFloat(billAmountValue) <= 0) {
            showError("Please enter a valid bill amount (greater than 0).");
            return;
        }

        if (percentageTipValue === "" || isNaN(percentageTipValue) || parseFloat(percentageTipValue) < 0) {
            showError("Please enter a valid tip percentage (0 or greater).");
            return;
        }

        // Parse values as numbers
        const billAmount = parseFloat(billAmountValue);
        const percentageTip = parseFloat(percentageTipValue);

        // Calculate tip amount
        const calculateTip = (percentageTip / 100) * billAmount;
        
        // Calculate total amount
        const totalAmount = billAmount + calculateTip;

        // Display results with 2 decimal places
        tipAmountElement.value = calculateTip.toFixed(2);
        totalAmountElement.value = totalAmount.toFixed(2);
    }

    function showError(message) {
        errorMessageElement.textContent = message;
        // Clear result fields on error
        tipAmountElement.value = "";
        totalAmountElement.value = "";
    }

    // Optional: Add input validation for real-time feedback
    billAmountElement.addEventListener('input', function() {
        if (this.value && (isNaN(this.value) || parseFloat(this.value) <= 0)) {
            this.style.borderColor = '#cf1124';
        } else {
            this.style.borderColor = '#cbd2d9';
        }
    });

    percentageTipElement.addEventListener('input', function() {
        if (this.value && (isNaN(this.value) || parseFloat(this.value) < 0)) {
            this.style.borderColor = '#cf1124';
        } else {
            this.style.borderColor = '#cbd2d9';
        }
    });
});
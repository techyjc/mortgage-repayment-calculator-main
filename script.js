const mortgageform = document.querySelector('.form');
const mortgagereset = document.querySelector('.form-reset');

const resultform = document.querySelector(".resultsshown");
const completeform = document.querySelector(".resultscomplete");

const mortgagevalue = document.querySelector(".mortgage-value");
const mortgageterm = document.querySelector(".mortgage-term");
const mortgagerate = document.querySelector(".mortgage-rate");
const mortgagepay = document.querySelectorAll(".radioopts");
let radiooption = "";

const monthlyrps = document.querySelector(".monthlyrp-value");
const totalrps = document.querySelector(".totalrp-value");

const rpoutput = document.querySelector(".rp-display");

function calculate() {
    const value = parseFloat(mortgagevalue.value);
    const term = parseFloat(mortgageterm.value);
    const rate = parseFloat(mortgagerate.value / 100);
    const opts = radiooption;

    let interest = parseFloat(value * rate);
    let repayments = Math.round(interest / 12);
    let totalrepayment = parseFloat(value + (interest * 30));

    if(radiooption === "repayments") {
        monthlyrps.textContent = repayments.toLocaleString("en-GB", {style:"currency", currency:"GBP"});
    
        totalrps.textContent = totalrepayment.toLocaleString("en-GB", {style:"currency", currency:"GBP"});
    }else {
        monthlyrps.textContent = repayments.toLocaleString("en-GB", {style:"currency", currency:"GBP"});

        rpoutput.textContent = "Total interest you'll repay over the term";
        totalrps.textContent = (interest * term).toLocaleString("en-GB", {style:"currency", currency:"GBP"});
    }
}

function validateField(field) {
    const errorEl = field.parentElement.parentElement.querySelector(".error");
    if (field.type === "radio") {
        if (!Array.from(mortgagepay).find(payopt => payopt.checked)) {
            errorEl.textContent = "This field is required.";
            return false;
        } else {
            radiooption = Array.from(mortgagepay).find(payopt => payopt.checked).value;
        }
    }

    if (field.type != "radio") {

        if (!field.validity.valid) {
            if (field.name === "mortgage_rate") {
                if (validateInterest(field.value) == false) {
                    errorEl.textContent = "Enter a whole number or decimal value.";
                }
                return validateInterest(field.value);
            }
            errorEl.textContent = "This field is required.";
            //field.dataset.error || ...
            return false;
        }

    }

    return true;
}

function checkinputtype(e) {
    console.log(e.key);
    if (e.key >= 0 && e.key <= 9 || e.key === "tab") {
    } else {
        e.preventDefault();
    }
}

function validateInterest(intValue) {
    const NUMFORMAT_REGEXP = /^\d{1,8}(\.\d\d?)?$/;
    if (!NUMFORMAT_REGEXP.test(intValue)) {
        return false;
    } else {
        return true;
    }
}

mortgagereset.addEventListener("click", function(e) {
    mortgageform.submit()
});

mortgagevalue.addEventListener("keypress", function (e) {
    checkinputtype(e);
});

mortgageterm.addEventListener("keypress", function (e) {
    checkinputtype(e);
});

mortgageform.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const fields = mortgageform.querySelectorAll('input');

    fields.forEach(field => {
        //console.log(`Checking ${field.name}`);
        const fieldValid = validateField(field);
        if (!fieldValid) {
            isValid = false;
        }
    });

    if (isValid) {
        calculate();
        resultform.style.display = "none"
        completeform.style.display = "grid"
    } else {

    }
});

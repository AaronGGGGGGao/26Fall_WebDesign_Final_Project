// home page 
function setupHomeQuiz() {
    const feedback = document.getElementById("quiz-feedback");

    if (!feedback){
        return;
    }

    const answerButtons = document.querySelectorAll(".quiz-choices button");
    const coffeePrice = 5;

    // check answer func 
    function checkAnswer(button) {
        const answer = Number(button.getAttribute("data-answer"));

        if (answer === coffeePrice) {
            feedback.textContent = "Correct!!! $5 is a quarter of your budget.";
            feedback.style.color = "";
            feedback.style.backgroundColor = "";
            feedback.style.fontSize = "16px";
        } else {
            feedback.textContent = "Try again! Subtract $15 from $20 to find the price.";
            feedback.style.color = "#7f1d1d";
            feedback.style.backgroundColor = "#ffa485";
            feedback.style.fontSize = "15px";
        }
    }

    for (const button of answerButtons) {
        button.addEventListener("click", function () {
            checkAnswer(button);
        });
    }
}

//call function
setupHomeQuiz();


// eat page 
function setupMeal(){
    const mealForm = document.getElementById("meal-form");

    if (!mealForm){
        return;
    }

    const budget = 20;
    //get 
    const choices = mealForm.querySelectorAll('input[name="meal"]');
    const selectedCount = document.getElementById("meal-count");
    const receiptItems = document.getElementById("receipt-items");
    const receiptEmpty = document.getElementById("receipt-empty");
    const receiptCount = document.getElementById("receipt-count");
    const mealTotal = document.getElementById("meal-total");
    const balanceLabel = document.getElementById("meal-balance-label");
    const mealBalance = document.getElementById("meal-balance");
    const mealWarning = document.getElementById("meal-warning");
    const resetButton = document.getElementById("reset-meal");

    function addDollar(string){
        return "$" + string;
    }


    //update the receipt menu
    function updateReceipt(){
        let count = 0;
        let total = 0;
        receiptItems.textContent = "";

        
        for (const choice of choices){
            if (choice.checked){
                let price = Number(choice.getAttribute("data-price"));
                let foodName = choice.parentElement.querySelector(".food-name");

                const row = document.createElement("li");
                const name = document.createElement("span");
                const cost = document.createElement("strong");

                row.className = "receipt-row";
                name.textContent = foodName.textContent;
                cost.textContent = addDollar(price);
                row.append(name, cost);
                receiptItems.append(row);

                count++;
                total += price;
            }
        }

        //calc # of selected item
        selectedCount.textContent = count + " selected";
        receiptCount.textContent = count + " items";

        if (count === 1){
            receiptCount.textContent = "1 item";
        }

        //hide according to # of items
        if (count === 0) {
            receiptItems.hidden = true;
            receiptEmpty.hidden = false;
        } else {
            receiptItems.hidden = false;
            receiptEmpty.hidden = true;
        }

        mealTotal.textContent = addDollar(total);

        let remaining = budget - total;

        if (remaining < 0){
            balanceLabel.textContent = "Over Budget";
            mealBalance.textContent = addDollar(-remaining);
            mealWarning.textContent = "Remove an item to stay within $20.";
            mealWarning.hidden = false;
            document.querySelector(".receipt-balance").style.backgroundColor = "#c02828";
        } else{
            balanceLabel.textContent = "Budget left";
            mealBalance.textContent = addDollar(remaining);
            mealWarning.hidden = true;
            mealForm.querySelector(".receipt-balance").style.backgroundColor = "";
        }
    }

    //reset button
    function resetMeal(){
        mealForm.reset();
        updateReceipt();
    }

    for (const choice of choices){
        choice.addEventListener("change", updateReceipt);
    }

    resetButton.addEventListener("click", resetMeal);
    updateReceipt();

}

//call function
setupMeal();




//explore page
function setupExplore(){
    const exploreForm = document.getElementById("explore-form");

    if (!exploreForm){
        return;
    }

    const budget = 20;
    const choices = exploreForm.querySelectorAll('input[name="stop"]');
    const selectedCount = document.getElementById("stop-count");
    const itineraryItems = document.getElementById("itinerary-items");
    const itineraryEmpty = document.getElementById("itinerary-empty");
    const itineraryCount = document.getElementById("itinerary-count");
    const itineraryTime = document.getElementById("itinerary-time");
    const itineraryTotal = document.getElementById("itinerary-total");
    const itineraryBalance = document.getElementById("itinerary-balance");
    const resetButton = document.getElementById("reset-itinerary");
    
    function addDollar(string) {
        return "$" + string;
    }

    function updateExplore(){
        let count = 0;
        let totalMinutes = 0;
        let totalPrice = 0;
        itineraryItems.textContent = "";

        for (const choice of choices){
            let label = choice.parentElement.querySelector("span");

            if (choice.checked){
                label.textContent = "Added to my day!";

                const stop = choice.closest(".stop");
                const stopName = stop.querySelector("h3").textContent;
                const price = Number(choice.getAttribute("data-price"));
                const minutes = Number(choice.getAttribute("data-minutes"));

                const row = document.createElement("li");
                const name = document.createElement("span");
                const cost = document.createElement("strong");

                row.className = "receipt-row";
                name.textContent = stopName;
                cost.textContent = addDollar(price);
                row.append(name, cost);
                itineraryItems.append(row);

                count++;
                totalMinutes += minutes;
                totalPrice += price;
            } else{
                label.textContent = "Add to my day";
            }
        }

        selectedCount.textContent = count + " selected";

        //calc # of selected item
        if (count === 1) {
            itineraryCount.textContent = "1 stop";
        } else {
            itineraryCount.textContent = count + " stops";
        }

        //update views
        if (count === 0) {
            itineraryItems.hidden = true;
            itineraryEmpty.hidden = false;
        } else {
            itineraryItems.hidden = false;
            itineraryEmpty.hidden = true;
        }

        itineraryTime.textContent = totalMinutes + " min(s)";
        itineraryTotal.textContent = addDollar(totalPrice);
        itineraryBalance.textContent = addDollar(budget - totalPrice);


    }

    function resetExplore(){
        exploreForm.reset();
        updateExplore();
    }


    //add eventlistener
    for (const choice of choices){
        choice.addEventListener("change", updateExplore);
    }

    resetButton.addEventListener("click", resetExplore);
    updateExplore();
}


//call function
setupExplore();
//Function that create "calculate subtotal"
function calculateSubtotal(service, sessions){
    //Switch that determnines what the user chose and assigns a price to it
    //creates a variable named price
    let price = 0;
    switch(service){
        case "Dental Check-up (PHP 850)":
            price = 850;
            break;

        case "Eye Check-up (PHP 900)":
            price = 900;
            break;
        
        case "Physical Exam (PHP 800)":
            price = 800;
            break;
        default:
            return "An unexpected error happened";
    }
    //multiplies the price and then multiplies it with the sessions
    price = price * sessions;
    //Returns value
    return price;
}

//Function that determines discount
function calculateDiscount(subTT, custType){
    //Switch that determnines what type of customer it is, (just checks if it was marked special)
    let discountTT = 0;
    switch(custType){
        case "special":
        discountTT = subTT * 0.15;
        break;   
    }
    //Returns value
    return discountTT;
    
}

function printSummary(){
    //Getting the variables that were inputted
    let inName = document.getElementById("fullname").value;
    let inNumber = document.getElementById("number").value;
    let inService = document.getElementById("service").value;
    let inSessions = parseInt(document.getElementById("sessions").value);
    let inCustType = document.getElementById("custType").value;

    //Function calls and final total
    let subTotal = calculateSubtotal(inService, inSessions);
    let discount = calculateDiscount(subTotal, inCustType);
    let total = subTotal - discount;

    //Printing the values
    document.getElementById("outName").innerHTML = "Name: " + inName;
    document.getElementById("outNumber").innerHTML = "Grade & Section: " + inNumber;
    document.getElementById("outService").innerHTML = "Order: " + inService;
    document.getElementById("outSessions").innerHTML = "Quantity: " + inSessions;
    document.getElementById("outSubTotal").innerHTML = "Subtotal: PHP " + subTotal;
    document.getElementById("outDiscount").innerHTML = "Discount: PHP " + discount;
    document.getElementById("outTotal").innerHTML = "Total: PHP " + total;

    //Returns false
    return false; 
}
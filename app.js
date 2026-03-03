function calculateZakat() {

    let totalAmount = document.getElementById("amount").value;

    totalAmount = Number(totalAmount);

    let zakat = totalAmount * 0.025;

    document.getElementById("result").innerText = 
        "Your Zakat is: " + zakat;
}
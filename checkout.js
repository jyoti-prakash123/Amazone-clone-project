document
.getElementById("checkoutForm")
.addEventListener("submit",(e)=>{

    e.preventDefault();

    const paymentMethod =
    document.querySelector(
    'input[name="payment"]:checked'
    ).value;

    const orderDetails = {

        name:
        document.getElementById("fullName").value,

        mobile:
        document.getElementById("mobile").value,

        address:
        document.getElementById("address").value,

        city:
        document.getElementById("city").value,

        state:
        document.getElementById("state").value,

        pincode:
        document.getElementById("pincode").value,

        payment:
        paymentMethod
    };

    localStorage.setItem(
        "orderDetails",
        JSON.stringify(orderDetails)
    );

    window.location.href =
    "success.html";

});
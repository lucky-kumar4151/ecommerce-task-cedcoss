const orders = {

    QM1001: {
    status: 1,
    delivery: "08 June 2026",
    customer: "Rahul Sharma",
    product: "Smart Watch",
    amount: "₹2,499"
},

    QM1002: {
        status: 2,
        delivery: "07 June 2026"
    },

    QM1003: {
        status: 3,
        delivery: "06 June 2026"
    },

   QM1004: {
    status: 4,
    delivery: "05 June 2026",
    customer: "Lucky Kumar",
    product: "Wireless Headphones",
    amount: "₹1,999"
}
};

function trackOrder(){

    const orderId =
    document.getElementById("orderId")
    .value
    .trim()
    .toUpperCase();

    const trackingSection =
    document.getElementById("trackingSection");

    const order = orders[orderId];

    if(!order){

        trackingSection.innerHTML=
        `
        <div class="error">
            ❌ Order ID not found
        </div>
        `;

        return;
    }

    const steps = [
        "Order Placed",
        "Packed",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    let html =
    `
    <div class="order-info">
        <h3>Order ID: ${orderId}</h3>
        <p><strong>Expected Delivery:</strong> ${order.delivery}</p>
    </div>

    <div class="progress-container">
        <div class="progress-bar">
    `;

    steps.forEach((step,index)=>{

        html += `
        <div class="step ${index <= order.status ? 'active':''}">
            <div class="circle">
                ${index + 1}
            </div>
            <div class="label">
                ${step}
            </div>
        </div>
        `;
    });

    html += `
        </div>
    </div>
    `;

    trackingSection.innerHTML = html;
}
document.getElementById("orderId")
.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        trackOrder();
    }
});
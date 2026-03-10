function getGrandTotal(){
            let Quantity = Number(document.getElementById("Quantity").value);
            let AdminFee = 50;
            let Subtotal = Number(Quantity) * Number(250)
            let GrandTotal = Subtotal + AdminFee;
            
            document.getElementById("Subtotal").innerHTML = `
             <div class="container-fluid">
            <h2>Payment Details</h2>
            <hr>
            <p>Subtotal: ${Subtotal}</p>
`;

            document.getElementById("GrandTotal").innerHTML = `
            
    
            <h2>Total:PHP ${GrandTotal}</h2>`;
}

    
const username = document.getElementById('username')
const invoice = document.getElementById("invoice");
const address = document.getElementById("address");
const invoicedate = document.getElementById("invoicedate");
const city = document.getElementById("city");
const particular = document.getElementById("particular")
const qty = document.getElementById("qty")
const rate = document.getElementById("rate")
const form = document.getElementById('form')
const btn = document.getElementById("formBtn")
const amount = document.getElementById('amount')
const totalAmt = document.getElementById("amount")
const gst = document.getElementById('gst')
const netamt = document.getElementById('netamt')
const showData = document.querySelector("#table tbody")
const items = [];


form.addEventListener("click",(e)=>{
    e.preventDefault();

    const totalAmt=()=>{
        amount.value = qty.value * rate.value
    }

    const netFinalAmt =()=>{
        netamt.value = gst.value * amount.value;
    }
    

    let obj = {
        username:username.value,
        invoice:invoice.value,
        address:address.value,
        invoicedate:invoicedate.value,
        city:city.value,
        particular:particular.value,
        qty:qty.value,
        rate:rate.value,
        amount:totalAmt(),
        totalAmt:totalAmt(),
        gst: gst.value,
        netamt:netFinalAmt()
    }

     items.push(obj)

     const addItems=()=>{
        showData.innerHTML = '';
        items.forEach((val,index)=>{
            const {username,invoice,address,invoicedate,city,particular,qty,rate,amount,totalAmt,gst,netamt} = val;
            let row = document.createElement("tr")
            row = `
                <tr>
                        <div class="col-8">
                            <td>${username}</td>
                        </div>
                        <div class="col-4">
                            <td>${invoice}</td>
                        </div>
                    </tr>
                    <tr>
                        <div class="col-8">
                            <td>${address}</td>
                        </div>
                        <div class="col-4">
                            <td>${invoicedate}</td>
                        </div>
                    </tr>
                    <tr>
                        <div class="col-8">
                            <td>${city}</td>
                        </div>
                    </tr>
                            <tr>
                            <thead>
                                <th>#</th>
                                <th>particular</th>
                                <th>Qty</th>
                                <th>Rate</th>
                                <th>Amount</th>
                                </thead>
                            </tr>
                            <tr>
                                <td>${index+1}</td>
                                <td>${particular}</td>
                                <td>${qty}</td>
                                <td>${rate}</td>
                                <td>${amount}</td>      
                                <td>${totalAmt}</td>      
                                <td>${gst}</td>      
                                <td>${netamt}</td>      
                            </tr>
                        <button class="btn btn-success" onclick=reset()>Clear</button>
            `
            showData.append(row);
        })
     }
})

const reset=()=>{
    username.value = ''
    invoice.value = ''
    address.value = ''
    invoicedate.value = ''
    city.value = ''
    particular.value = ''
    qty.value = ''
    rate.value = ''
    amount.value = ''
}
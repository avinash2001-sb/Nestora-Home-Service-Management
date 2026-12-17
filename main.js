
var bookings=JSON.parse(localStorage.getItem("bookings")) || []
var bookingsid;
var loginUserId=JSON.parse(localStorage.getItem("loginUserId")) || null


function booknow(id){
document.getElementById('services').innerHTML=""

var filterlogin=servicedata.find(value=>{
	return value.id==loginUserId
})
console.log(filterlogin)
if(filterlogin){
	bookingsid=id

	if(id==1){
document.getElementById('services').innerHTML=`
<div class="bookinginput">

    <h2>🔧 Plumbing Service</h2>
    <p>Book your plumbing service easily</p>

    <input id="name" type="text" placeholder="Enter Your Name">

    <input id="number" type="text" placeholder="Mobile Number">

    <select id="service">
        <option value="">Select Plumbing Service</option>
        <option>Pipe Leakage Repair</option>
        <option>Tap Repair & Replacement</option>
        <option>Bathroom Plumbing</option>
        <option>Kitchen Plumbing</option>
        <option>Toilet Repair</option>
        <option>Others</option>
    </select>

    <input id="date" type="date">

    <input id="time" type="time">

    <div class="bookingbuttons">

        <button class="btn-submit" onclick="submit()">Submit Booking</button>

        <a href="service.html">
            <button class="btn-cancel" type="button">Cancel</button>
        </a>

    </div>

</div>
`	
}else if(id==2){


document.getElementById('services').innerHTML=`
<div class="bookinginput">

    <h2>🧹 Cleaning Service</h2>
    <p>Book your home cleaning service</p>

    <input id="name" type="text" placeholder="Enter Name">

    <input id="number" type="text" placeholder="Mobile Number">

    <select id="service">
        <option value="">Select Cleaning Service</option>
        <option>Full Home Cleaning</option>
        <option>Bathroom Cleaning</option>
        <option>Kitchen Deep Cleaning</option>
        <option>Bedroom Cleaning</option>
        <option>Living Room Cleaning</option>
        <option>Sofa Cleaning</option>
        <option>Others</option>
    </select>

    <input id="date" type="date">

    <input id="time" type="time">

    <div class="bookingbuttons">
        <button class="btn-submit" onclick="submit()">Submit Booking</button>

        <a href="service.html">
            <button class="btn-cancel" type="button">Cancel</button>
        </a>
    </div>

</div>
`

}else if(id==3){


document.getElementById('services').innerHTML=`
<div class="bookinginput">

    <h2>⚡ Electric Service</h2>
    <p>Book your electrical service easily</p>

    <input id="name" type="text" placeholder="Enter Your Name">

    <input id="number" type="text" placeholder="Mobile Number">

    <select id="service">
        <option value="">Select Electric Service</option>
        <option>Fan Installation & Repair</option>
        <option>Light Installation & Repair</option>
        <option>Switch & Socket Repair</option>
        <option>Wiring & Rewiring</option>
        <option>MCB / Fuse Repair</option>
        <option>Others</option>
    </select>

    <input id="date" type="date">

    <input id="time" type="time">

    <div class="bookingbuttons">
        <button class="btn-submit" onclick="submit()">Submit Booking</button>
        <a href="service.html">
            <button class="btn-cancel" type="button">Cancel</button>
        </a>
    </div>

</div>
`	

}
}else{
	window.location.href= "login.html"
}

console.log(id)

}
var plumbingid=localStorage.getItem("loginUserId")

function submit() {

    var name = document.getElementById("name").value.trim();
    var number = document.getElementById("number").value.trim();
    var service = document.getElementById("service").value;
    var date = document.getElementById("date").value;
    var time = document.getElementById("time").value;

    if (name == "" || number == "" || service == "" || date == "" || time == "") {
        alert("Please fill all fields");
        return;
    }

    if (!/^[0-9]{10}$/.test(number)) {
        alert("Enter valid mobile number");
        return;
    }

    bookings.push({

        id: Date.now(),
        BookingId: bookingsid,
        Name: name,
        Number: number,
        Service: service,
        Date: date,
        Time: time,
        userid: plumbingid,
        Paymentstatus: "Pending"

    });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking Confirmed");

    document.getElementById("name").value = "";
    document.getElementById("number").value = "";
    document.getElementById("service").selectedIndex = 0;
    document.getElementById("date").value = "";
    document.getElementById("time").value = "";

}

// MY BOOKINGS
 
 function displaymybookings(id) {

    var plumbingbooking = document.getElementById("plumbingbooking");

    var filterbooking = bookings.filter(s =>
        s.BookingId == id && s.userid == plumbingid
    );

    plumbingbooking.innerHTML = "";

    if (filterbooking.length == 0) {

        plumbingbooking.innerHTML = "NO RECORD FOUND";

    } else {

        filterbooking.map((value, index) => {

            plumbingbooking.innerHTML += `

                <div class="card p-3 m-3">

                    <p>Booking Id: ${value.id}</p>
                    <p>Name: ${value.Name}</p>
                    <p>Number: ${value.Number}</p>
                    <p>Service: ${value.Service}</p>
                    <p>Date: ${value.Date}</p>
                    <p>Time: ${value.Time}</p>

                    <div>

                    ${value.Paymentstatus == "Paid"

                    ? `<button class="btn btn-secondary" disabled>PAID ✓</button>`

                    : `<button class="btn btn-success" onclick="payment(${value.id})">PAYMENT</button>`

                    }

                    </div>

                </div>

            `;

        });

    }

}



function plumbingbtn() {
    displaymybookings(1);
}

function cleaningbtn() {
    displaymybookings(2);
}

function electricbtn() {
    displaymybookings(3);
}
function payment(id) {

    var options = {

        key: "rzp_test_U7Tr8EKfUIwHae",

        amount: 50000,
        currency: "INR",

        name: "Home Service Management",
        description: "Service Payment",

        handler: function (response) {

            alert("Payment Successful!");

            console.log(response.razorpay_payment_id);

            // Find booking

            var findbooking = bookings.find(s => s.id == id);

            if (findbooking) {

                findbooking.Paymentstatus = "Paid";

                findbooking.PaymentId = response.razorpay_payment_id;

                // Update Local Storage

                localStorage.setItem("bookings", JSON.stringify(bookings));

                alert("Payment Status Updated");

                location.reload();

            }

        }

    };

    var rzp = new Razorpay(options);

    rzp.open();

}


// admin

function displayadminbookings(id) {

    var plumbingbooking = document.getElementById("plumbingbooking");

    var filterbooking = bookings.filter(s => s.BookingId == id);

    plumbingbooking.innerHTML = "";

    if (filterbooking.length == 0) {

        plumbingbooking.innerHTML = "NO RECORD FOUND";

    } else {

        filterbooking.map((value, index) => {

            plumbingbooking.innerHTML += `

                <div class="card p-3 m-3">

                    <p>Booking Id: ${value.id}</p>
                    <p>Customer Name: ${value.Name}</p>
                    <p>Mobile: ${value.Number}</p>
                    <p>Service: ${value.Service}</p>
                    <p>Date: ${value.Date}</p>
                    <p>Time: ${value.Time}</p>

                    <div>
                        Payment Status:

                        ${value.Paymentstatus == "Paid"

                        ? `<span class="badge bg-success">PAID ✓</span>`

                        : `<span class="badge bg-warning text-dark">PENDING</span>`

                        }

                    </div>

                </div>

            `;

        });

    }

}


function plumbinghistorybtn() {
    displayadminbookings(1);
}

function cleaninghistorybtn() {
    displayadminbookings(2);
}

function electrichistorybtn() {
    displayadminbookings(3);
}


function contact() {

    var name = document.getElementById("name").value.trim();
    var number = document.getElementById("number").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value.trim();

    if (name == "" || number == "" || email == "" || subject == "" || message == "") {
        alert("Please fill all the fields");
        return;
    }

    if (!/^[0-9]{10}$/.test(number)) {
        alert("Enter a valid 10 digit mobile number");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Enter a valid email address");
        return;
    }

    var contactdata = JSON.parse(localStorage.getItem("contactdata")) || [];

    var contactdetails = {
        id: Date.now(),
        name: name,
        number: number,
        email: email,
        subject: subject,
        message: message
    };

    contactdata.push(contactdetails);

    localStorage.setItem("contactdata", JSON.stringify(contactdata));

    alert("Message sent successfully!");

    document.getElementById("name").value = "";
    document.getElementById("number").value = "";
    document.getElementById("email").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("message").value = "";
}




// login page

var servicedata= JSON.parse(localStorage.getItem("servicedata")) || []

function loginsubmit(){

var name=document.getElementById("name").value.trim()
var email=document.getElementById("email").value.trim()
var age=document.getElementById("age").value.trim()


var password=document.getElementById("password").value.trim()
var special="@#$%^&!*()~_+}{>?</.1234567890"
var checkspecial=special.split("").some((value)=> {
			return password.includes(value)})

var valid=true

	if(name==""){
		document.getElementById("nameerror").innerHTML="* Name is required"
		valid=false
	}else{
		document.getElementById("nameerror").innerHTML=""
	}
	
	if(age==""){
		document.getElementById("ageerror").innerHTML="* Age is required"
		valid=false

	}else if(Number(age)<=0 ){
		document.getElementById("ageerror").innerHTML="* Enter a valid age"
		valid=false
	}
	else{
		document.getElementById("ageerror").innerHTML=""
	}

	if(email==""){
		document.getElementById("emailerror").innerHTML="* E-mail is required"
		valid=false

	}else if(!email.includes("@gmail.com")){
		document.getElementById("emailerror").innerHTML="@gmail.com missing"
    	valid=false

	}
	else{
		document.getElementById("emailerror").innerHTML=""
	}

	if(password==""){
		document.getElementById("passworderror").innerHTML="* Password is required"
		valid=false

	}else if(password.length < 8) {
    	document.getElementById("passworderror").innerHTML = "Minimum 8 characters required";
    	valid=false
	}
	else if(!checkspecial) {
    	document.getElementById("passworderror").innerHTML = "Include at least one special character";
    	valid=false

	}else{
		document.getElementById("passworderror").innerHTML=""
	}
	
     var id=Math.random();
	if(valid){servicedata.push({name,age,email,password,id:id})
		
		localStorage.setItem("servicedata",JSON.stringify(servicedata)) || []


		document.getElementById("name").value=""
		document.getElementById("age").value=""
		document.getElementById("email").value=""
		document.getElementById("password").value=""

		
		alert("Registred successfully Login To Book Your Service")

	}
}	


		localStorage.setItem("servicedata",JSON.stringify(servicedata)) || []


function login(){ 	 	
	document.getElementById("display").innerHTML=`
		<div class="login-field p-3">
		<input type="text"class="logininput" name="" id="loginname" placeholder="Username"><br> 
		<input class="mt-2 logininput" type="password" name="" id="loginpassword" placeholder="password">
		<p class="text-danger mb-3 mt-3" id="loginpassworderror"></p class="text-danger mb-3 mt-3">
		<button class="signin-btn btn-primary mb-3" onclick="finallogin()" >LOG IN</button>
		<a href="login.html"><button class="register-btn"  >Back</button></a>
		</div>
	`
}

function finallogin(){

var loginname=document.getElementById("loginname").value.trim()
var loginpassword=document.getElementById("loginpassword").value.trim()

var filterdata=servicedata.find((value)=>{

	return value.name==loginname && value.password==loginpassword 
})
if(filterdata){


		localStorage.setItem("loginUserId",filterdata.id);
		alert("login successfully")

		window.location.href="service.html"
		document.getElementById("loginname").value=""
		document.getElementById("loginpassword").value=""
}
else{
	console.log("ellame thappu")
	document.getElementById("loginpassworderror").innerHTML=" * PLEASE CHECK THE USER NAME & PASSWORD"

}

}

var a=servicedata.find(s=> s.id==loginUserId);

if(loginUserId!==null){
	
	document.getElementById("loginstatus").innerHTML= `<span class="loglogo">${a.name[0].toUpperCase()}${a.name[1].toUpperCase()}</span> LOG OUT`;
}


if(a && a.name=="avinash" && a.password=="admin@123"){

    document.getElementById("customer").style.display="block";

}

console.log(a)


function logout() {

	if(loginUserId!==null){
		localStorage.removeItem("loginUserId")
		alert("LOGGED OUT SUCCESSFULLY")
		window.location.href="service.html"

	document.getElementById("loginstatus").innerHTML="LOG IN"

	}else{
		alert("YOU MUST LOGIN FIRST")
	}
}

function customerdetails() {
		window.location.href="admin.html"


	
}

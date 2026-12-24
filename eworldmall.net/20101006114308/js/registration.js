function checkform() {
	
	// check to make sure all fields are populated and there are no
	// returned errors.
	
	var user = document.getElementById("username").value;
	var first = document.getElementById("first").value;
	var last = document.getElementById("last").value;
	var email = document.getElementById("email").value;
	var phone = document.getElementById("phone").value;
	var pass1 = document.getElementById("pass1").value;
	var pass2 = document.getElementById("pass2").value;
	
	var userm = document.getElementById("userresponse").innerHTML;
	var firstm = document.getElementById("fnameresponse").innerHTML;
	var lastm = document.getElementById("lnameresponse").innerHTML;
	var emailm = document.getElementById("emailresponse").innerHTML;
	var phonem = document.getElementById("phoneresponse").innerHTML;
	var pass1m = document.getElementById("pass1response").innerHTML;
	
	if ((user == "") || (first == "") || (last == "") || (email == "") || (phone == "") || (pass1 == "")) {
	alert("Error on Form");
	return false;
	}else if ((userm != "") || (firstm != "") || (lastm != "") || (emailm != "") || (phonem != "") || (pass1m != "")) {
	alert("Error on Form");
	return false;
	}else{
	return true;
	}
	
}

	/*
function checkUser() {
	
	var user = document.getElementById("username").value;
	//alert(user);
	var url    = 'actions/registration.php';
	var rand   = Math.random(9999);
	var pars   = 'action=checkuser' + '&user=' + user + '&rand=' + rand;
	var myAjax = new Ajax.Request( url, {method: 'get', parameters: pars, onComplete: showUserResponse()} );
}
function showUserResponse (originalRequest) {

	document.getElementById("userresponse").innerHTML = originalRequest.responseText;
}
*/

function checkPass() {
	var pass1 = document.getElementById("pass1").value;
	var pass2 = document.getElementById("pass2").value;
	
	if (pass1 != pass2)
	{	
		document.getElementById("passresponsefail").innerHTML = "Passwords do not match";
		
	}else{
		document.getElementById("passresponsefail").innerHTML = "";
	}
	
	if (pass1.length < 6)
	{	
		document.getElementById("passresponselen").innerHTML = "Password must be at least 6 digits";
		
	}else{
		
		document.getElementById("passresponselen").innerHTML = "";
	}
	
	/*
	var url    = 'actions/registration.php';
	var rand   = Math.random(9999);
	var pars   = 'action=checkpass' + '&pass1=' + pass1 + '&pass2=' + pass2 + '&rand=' + rand;
	var myAjax = new Ajax.Request( url, {method: 'get', parameters: pars, onComplete: showPassResponse()} );
	*/

}

function checkFirst() {
	var name = document.getElementById("first").value;
	if (name == "") {
	$('fnameresponse').innerHTML = "First Name Required";	
	}else{
	$('fnameresponse').innerHTML = "";	
	}
}

function checkLast() {
	var last = document.getElementById("last").value;
	if (last == "") {
	$('lnameresponse').innerHTML = "Last Name Required";	
	}else{
	$('lnameresponse').innerHTML = "";	
	}
}

function checkPhone() {
	var phone = document.getElementById("phone").value;
	if (phone == "") {
	$('phoneresponse').innerHTML = "Phone Required";	
	}else{
	$('phoneresponse').innerHTML = "";	
	}
}

function checkEmail() {
	var email = document.getElementById("email").value;
	if (email == "") {
	$('emailresponse').innerHTML = "Email Required";	
	}else{
	$('emailresponse').innerHTML = "";	
	}
}

function addUser() {
	var username = document.getElementById("username").value;
	var first = document.getElementById("first").value;
	var last = document.getElementById("last").value;
	var phone = document.getElementById("phone").value;
	var email = document.getElementById("email").value;
	var pass1 = document.getElementById("pass1").value;

	var url    = 'actions/registration.php';
	var rand   = Math.random(9999);
	var pars   = 'action=adduser' + '&username=' + username + '&first=' + first + '&last=' + last + '&email=' + email + '&pass1=' + pass1 + '&phone=' + phone + '&rand=' + rand;
	var myAjax = new Ajax.Request( url, {method: 'get', parameters: pars, onComplete: step2} );

}
function step2() {
	//window.location="register_activate.php";
}
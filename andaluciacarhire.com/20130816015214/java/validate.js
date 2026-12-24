var REGEX = {"valid_email":"^[_A-Za-z0-9-]+(\\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\\.[A-Za-z0-9-]+)*(\\.[A-Za-z]{2,4})$","valid_phone":"^[\\*\\(\\)\\ \\+0-9-]{3,50}$","valid_promotion_code":"^[A-Za-z]{3}[0-9]{2,12}$","valid_zip":"^[\\ A-Za-z0-9-\\\/]{1,20}$","valid_name":"^[A-Za-z '-]{2,50}$","valid_reservnum":"^[0-9]{8}$","valid_password":"^(?=[_A-Za-z0-9-]{3,20}$).*[^0-9]","valid_address":"^[A-Za-z0-9\\.,:;\\(\\)'\"\\\/ \\u0400-\\u04FF\\u0080-\\u00FF\\u0100-\\u017F\\u0180-\\u024F-]{3,50}$","valid_date":"^(19|20)[0-9][0-9][- ](0?[1-9]|1[012])[- ](0?[1-9]|[12][0-9]|3[01])$","valid_year":"^(19|20)[0-9][0-9]$","valid_month":"^(0?[1-9]|1[012])$","valid_day":"^(0?[1-9]|[12][0-9]|3[01])$","valid_age":"^[1-9][0-9]$","valid_cvv2":"^[0-9]{3,4}$","empty":"^$"};

function isArray(testObject) {
    return testObject && !(testObject.propertyIsEnumerable('length')) && typeof testObject === 'object' && typeof testObject.length === 'number';
}

function isValidRegex(input, regex) {
	return input.match(new RegExp(regex)) != null;
}

function isNameValid(nameId) {
//	return isValidRegex(document.getElementById(nameId).value, REGEX['valid_name']);
return true;
}

function isEmailValid(emailId) {
//	return isValidRegex($('#' + emailId).val(), REGEX['valid_email']);
return true;
}

function isPhoneValid(phoneId) {
//	return isValidRegex($('#' + phoneId).val(), REGEX['valid_phone']);
return true;
}

function isPromotionCodeValid(codeId) {
	return isValidRegex($('#' + codeId).val(), REGEX['valid_promotion_code']);
}

function isReservNumberValid(numberId) {
	return isValidRegex($('#' + numberId).val(), REGEX['valid_reservnum']);
}

function isPasswordValid(passwordId) {
	return isValidRegex($('#' + passwordId).val(), REGEX['valid_password']);
}

function isAddressValid(addressId) {
//	return isValidRegex($('#' + addressId).val(), REGEX['valid_address']);
return true;
}

function isZipValid(zipId) {
//	return isValidRegex($('#' + zipId).val(), REGEX['valid_zip']);
return true;
}

function isAgeValid(ageId) {
	return isValidRegex(document.getElementById(ageId).value, REGEX['valid_age']);
}

function isCvv2Valid(id) {
	return isValidRegex($('#' + id).val(), REGEX['valid_cvv2']);
}

function equalValues(id, id2) {
	return $('#' + id).val() == $('#' + id2).val();
}

function isEmpty(id) {
//	return $('#' + id).val() == '';
return true;
}

function isNonZero(id) {
	return $('#' + id).val() != '0';
}



function isChecked(id) {
	return $('#' + id + ':checked').length;
}

function isCreditCardNumberValid(numberId) {
	var number = $('#' + numberId).val();
	if(number.length == 0) {
		return false;
	}
	var length = number.length;
	var idx = length - 2;
	var sum = 0;
	var digit = 0;
	var result = 0;

	for (var i = length - 1;i >= 0; i--) {
		digit = parseInt(number.substring(i, i+1), 10);
		if (i == idx) {
			idx -= 2;
			result = digit * 2;
			if (result >= 10) {
				sum += (result - 9);
			} else {
				sum += result;
			}
		} else {
			sum += digit;
		}
	}

	return sum % 10 == 0;
}


function userMessage(message) {
	alert(message);
}

function validateFunction(labelId, callback) {
	if (!callback) {
		$('#' + labelId).css('color', 'red');
	} else {
		$('#' + labelId).css('color', 'black');
	}
}


function colorize (labelId, inputId, callbacks) {
	var color = validate(inputId, callbacks) ? 'black' : 'red';
	$('#' + labelId).css('color', color);
}

/* return true, if any callback returns true */
function validate(inputId, callback) {
	if (isArray(callback)) {
		for (var i=0; i<callback.length; i++) {
			if (callback[i](inputId)) return true;
		}
		return false;
	} else {
		return callback(inputId);
	}
}

function checkStep3Form() {
	var message = "";
	var ok = true;

	function report(errMessage) {
		message += errMessage + "\n";
		ok = false;
	}

	if (!document.getElementById('terms').checked) report("Please read through Terms &amp; Conditions and confirm your agreement by checking this box.");
	if (!validate('firstname_input', isNameValid)) report("Entered first name is not valid. Please revise.");
	if (!validate('lastname_input', isNameValid)) report("Entered Last name is not valid. Please revise");
	if (!validate('email_input', isEmailValid)) report ("Entered email address is not valid. Please revise");
	if (!validate('phone_input', isPhoneValid)) report ("Phone number you have provided is not valid");    

	if (!ok) {
				userMessage(message);
	}
	return ok;
}

function checkSearchboxForm() {
	var message = "";
	var ok = true;

	function report(errMessage) {
		message += errMessage + "\n";
		ok = false;
	}

	if (parseInt($('#ie_driver_age').value,10) < 18) report("Provided driver age is not valid. Please revise");
	if ($('#ie_delivery_country').value == "0") report("Selected Country is not valid");
	if ($('#ie_delivery_location').value == "0") report("Selected location is not valid.");


	if (!ok) {
				userMessage(message);
	}
	return ok;
}

function checkBookForm(form) {
	var message = "";
	var ok = true;

	function report(errMessage) {
		message += errMessage + "\n";
		ok = false;
	}

	if (!validate('firstname_input', isNameValid)) report("Entered first name is not valid. Please revise.");
	if (!validate('lastname_input', isNameValid)) report("Entered Last name is not valid. Please revise");
	if (!validate('email_input', isEmailValid)) report("Entered email address is not valid. Please revise");
	if (!validate('phone_input', isPhoneValid)) report("Phone number you have provided is not valid");
	if (!validate('address_input', isAddressValid)) report("The address you provided is not valid. Please review and correct it.");
	if (!validate('city_input', isAddressValid)) report("City is not valid. Please revise.");
	if (!validate('zip_input', isZipValid)) report("Entered postal code is not valid");

	if (ok) {
		form.submit();
		return true;
	}

	var inputs = ['firstname_input', 'lastname_input', 'email_input', 'phone_input', 'address_input', 'city_input',
			'zip_input', 'cc_holder', 'cc_number_input', 'cc_cvv2_input'];
	for (var i=0; i<inputs.length; i++) $('#' + inputs[i]).keyup();
	userMessage(message);
	return false;
}

function checkQuoteForm() {
	var message = "";
	var ok = true;

	function report(errMessage) {
		message += errMessage + "\n";
		ok = false;
	}
	if (!document.getElementById('terms').checked) report("Please read through Terms & Conditions and confirm your agreement by checking this box.");
	if (!validate('client_firstname', isNameValid)) report("Entered first name is not valid. Please revise.");
	if (!validate('client_lastname', isNameValid)) report("Entered Last name is not valid. Please revise");
	if (!validate('client_address', isAddressValid)) report("The address you provided is not valid. Please review and correct it.");
	if (!validate('client_city', isAddressValid)) report("City is not valid. Please revise.");
//	if (!validate('state', [isAddressValid,isEmpty])) report("State is not valid");
	if (!validate('client_postcode', [isZipValid,isEmpty])) report("Entered postal code is not valid");
	if (!validate('client_country', isAddressValid)) report("Entered Country is not valid. Please revise.");
	if (!validate('client_email', isEmailValid)) report("Entered email address is not valid. Please revise");
	if (!validate('client_phone', [isPhoneValid,isEmpty])) report("Phone number you have provided is not valid");
//	if (!validate('client_cellphone', [isPhoneValid,isEmpty])) report("Cellphone is not valid. Please revise");
//	if (!validate('client_fax', [isPhoneValid,isEmpty])) report("Entered Fax number is not valid. Please revise.");

	if (document.getElementById('client_phone').value == '') report("Please provide phone number");

	var inputs = ['firstname_input', 'lastname_input', 'address', 'city', 'state', 'zip', 'country', 'email_input',
				'telephone_input', 'cellphone_input', 'fax_input'];
//	for (var i=0; i<inputs.length; i++) $('#' + inputs[i]).keyup();

	if (!ok) {
		userMessage(message);
	} else {
          if (document.getElementById('cc_type').value == 'Paypal') // Paypal
            document.getElementById('book_and_pay').action = '/en/booking_part2.php';
          else			// Tarjeta
            document.getElementById('book_and_pay').action = '/en/booking_part2_visa.php';
          document.getElementById('book_and_pay').submit();
        }
	return ok;
}

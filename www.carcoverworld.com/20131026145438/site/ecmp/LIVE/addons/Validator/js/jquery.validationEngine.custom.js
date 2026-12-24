



(function($) {

	$.fn.validationEngineLanguage = function() {};

	$.validationEngineLanguage = {

		newLang: function() {

			$.validationEngineLanguage.allRules = 	{

					"required":{

						"regex":"none",

						"alertText":"* This field is required",

						"alertTextCheckboxMultiple":"* Please select an option",

						"alertTextCheckboxe":"* This checkbox is required"},

					"length":{

						"regex":"none",

						"alertText":"* Between ",

						"alertText2":" and ",

						"alertText3": " characters allowed"},

					"maxCheckbox":{

						"regex":"none",

						"alertText":"* Checks allowed Exceeded"},

					"minCheckbox":{

						"regex":"none",

						"alertText":"* Please select ",

						"alertText2":" options"},

					"confirm":{

						"regex":"none",

						"alertText":"* Your field is not matching"},

					"equals":{

						"regex":"none",

						"alertText":"* Your field is not matching"},

					"telephone":{

						"regex": /^([\+][0-9]{1,3}[ \.\-])?([\(]{1}[0-9]{2,6}[\)])?([0-9 \.\-\/]{3,20})((x|ext|extension)[ ]?[0-9]{1,4})?$/,

						"alertText":"* Invalid phone number"},

					"email2":{

						"regex":"/^([a-zA-Z0-9_\.\+\-])+\@(([a-zA-Z0-9\.\-])+\.)+([a-zA-Z0-9]{2,6})+$/",

						"alertText":"* Invalid email address"},

					"email":{

						"regex": /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?$/i,

						"alertText": "* Invalid email address"},

					"date":{

						"regex":"/^[0-9]{4}\-\[0-9]{1,2}\-\[0-9]{1,2}$/",

						"alertText":"* Invalid date, must be in YYYY-MM-DD format"},

					"onlyNumber":{

						"regex":"/^[0-9]+$/",

						"alertText":"* Numbers only"},

					"complexNumber":{

						"regex":"/^[0-9\-\.]+$/",

						"alertText":"* Numbers only"},

					"noSpecialCaracters":{

						"regex":"/^[0-9a-zA-Z]+$/",

						"alertText":"* Letters and numbers only"},

					"onlyLetter":{

						"regex":"/^[a-zA-Z\ \']+$/",

						"alertText":"* Letters and spaces only"},

					"name":{

						"regex":"/^[a-zA-Z\ \-]+$/",

						"alertText":"* Letters, spaces, and hyphens only"},

					"textSimple":{

						"regex":"/^[0-9a-zA-Z\ \.\?\,\'\!\$\\\"\(\)\%\&]+$/",

						"alertText":"* Only letters, numbers, spaces, and the following characters $?,'!(.)\"%&."},

          				"eicpValidateBilling":{
	          				"nname":"eicpValidateBilling",
		          			"alertText":"* Zip Code is invalid for state"},
			          	"eicpValidateShipping":{
				          	"nname":"eicpValidateShipping",
						"alertText":"* Zip Code is invalid for state"},
       					"eicpValidateCardNumber":{
				          	"nname":"eicpValidateCardNumber",
						"alertText":"* Credit Card Number is invalid"},
					"eicpMonth":{
						"nname":"eicpMonth",
						"alertText":"* This field is required"},
					"eicpYear":{
						"nname":"eicpYear",
						"alertText":"* This field is required"},
	   				"validateBilZip":{

	          				"nname":"validateBilZip",

		          			"alertText":"* Zip Code is invalid for state"},

			          	"validateShiZip":{

				          	"nname":"validateShiZip",

						"alertText":"* Zip Code is invalid for state"},

					"reCaptchaVal":{

						"nname":"reCaptchaVal",

						"alertText":"* Your captcha is incorrect. Please try again."},

    					"imageJpg":{

						"nname":"imageJpg",

    						"alertText":"* Image must be a .JPG file"}

					}



		}

	}

})(jQuery);



$(document).ready(function() {	

	$.validationEngineLanguage.newLang()

});

function eicpMonth()
{
	var payment_card_month = $('#payment_card_month').val();	
	retVal = false;
	if(payment_card_month)
	{
		retVal = true;
	}
	return retVal;
}


function eicpYear()
{
	var payment_card_year = $('#payment_card_year').val();	
	retVal = false;
	if(payment_card_year)
	{
		retVal = true;
	}
	return retVal;
}



function validateShiZip() 
{
	// default to being an error
	var retVal = false;
	$.ajax({
		type: 'POST',
		url: '/site/?command=estoreVerifyStateZip&ajax=1&ajdt=1',
		data: 'state='+$('#shi_state').val()+'&zip='+$('#shi_zip').val(),
		dataType: 'json',
		async: false,
		success: function(fmsg) {
			if (fmsg==true) {
				retVal = true;
			}
		}
	});
	return retVal;
}



function validateBilZip() {

	// default to being an error

	var retVal = false;

	$.ajax({

		type: 'POST',

		url: '/site/?command=estoreVerifyStateZip&ajax=1&ajdt=1',

		data: 'state='+$('#bil_state').val()+'&zip='+$('#bil_zip').val(),

		dataType: 'json',

		async: false,

		success: function(fmsg) {

			if (fmsg==true) {

				// if there was no error

				retVal = true;

			}

		}

	});

	return retVal;

}

function eicpValidateShipping()
{
	// default to being an error
	var retVal = false;
	var cart_shipping_state = $('select[name=cart_shipping_state]').val();
	var cart_shipping_zipcode = $('#cart_shipping_zipcode').val();
	var params = '&state='+cart_shipping_state+'&zipcode='+cart_shipping_zipcode;
	$.ajax({
		type: 'POST',
		url: '/site/?command=eicpValidateAddress&ajax=1&ajdt=1',
		data: params,
		async: false,
		success: function(data) 
		{
			if (data) 
			{
				retVal = true;
			}
		}
	});
	return retVal;
}


function eicpValidateBilling()
{
	// default to being an error
	var retVal = false;
	var cart_billing_state = $('select[name=cart_billing_state]').val();
	var cart_billing_zipcode = $('#cart_billing_zipcode').val();	
	var params = '&state='+cart_billing_state+'&zipcode='+cart_billing_zipcode;
	$.ajax({
		type: 'POST',
		url: '/site/?command=eicpValidateAddress&ajax=1&ajdt=1',
		data: params,
		async: false,
		success: function(data) 
		{
			if (data) 
			{
				retVal = true;
			}
		}
	});
	return retVal;
}

function eicpValidateCardNumber()
{
	var retVal = false;
	var payment_card_type = $('#payment_card_type').val();
	var payment_card_number = $('#payment_card_number').val();
	var ccCheckRegExp = /[^\d ]/;
	retVal = !ccCheckRegExp.test(payment_card_number);
	if (retVal) 
	{
		var cardNumbersOnly = payment_card_number.replace(/ /g,"");
		var cardNumberLength = cardNumbersOnly.length;
		var lengthIsValid = false;
		var prefixIsValid = false;
		var prefixRegExp;
		switch(payment_card_type) 
		{
			case "mc":
			lengthIsValid = (cardNumberLength == 16);
			prefixRegExp = /^5[1-5]/;
			break;
			case "visa":
			lengthIsValid = (cardNumberLength == 16 || cardNumberLength == 13);
			prefixRegExp = /^4/;
			break;
			case "amex":
			lengthIsValid = (cardNumberLength == 15);
			prefixRegExp = /^3(4|7)/;
			break;
			case "disc":
			lengthIsValid = (cardNumberLength == 15);
			prefixRegExp = /^6011/;
			break;
			default:
			prefixRegExp = /^$/;
			alert("Card type not found");
		}
		prefixIsValid = prefixRegExp.test(cardNumbersOnly);
		retVal = prefixIsValid && lengthIsValid;
	}
	if (retVal) 
	{
		var numberProduct;
		var numberProductDigitIndex;
		var checkSumTotal = 0;
		for (digitCounter = cardNumberLength - 1; digitCounter >= 0; digitCounter--) 
		{
			checkSumTotal += parseInt (cardNumbersOnly.charAt(digitCounter));
			digitCounter--;
			numberProduct = String((cardNumbersOnly.charAt(digitCounter) * 2));
			for (var productDigitCounter = 0; productDigitCounter < numberProduct.length; productDigitCounter++) 
			{
				checkSumTotal += parseInt(numberProduct.charAt(productDigitCounter));
			}
		}
		retVal = (checkSumTotal % 10 == 0);
	}
	return retVal;
}


function imageJpg(){

	if($("#field_Image").val() != ""){

		var ext = $('#field_Image').val().split('.').pop().toLowerCase();

		var allow = new Array('jpg','jpeg');

		if(jQuery.inArray(ext, allow) == -1) {

			 return false;

		}else{

    			return true

		}  

	}else{

		 return false;

	}

}



function reCaptchaVal(){



    var challengeField = $('#recaptcha_challenge_field').val();

    var responseField = $('#recaptcha_response_field').val();

    var captchaURL = ecmpUrl+'/addons/Validator/recaptcha.ajax.php';



    var capResp = $.ajax({

    type: 'POST',

    url: captchaURL,

    data: 'recaptcha_challenge_field=' + challengeField + '&recaptcha_response_field=' + responseField,

    async: false

    }).responseText;



    if(capResp.indexOf('success') != -1){

          return true;

    }

    else{

          return false;

    }

}




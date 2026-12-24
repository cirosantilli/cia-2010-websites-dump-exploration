function validateEmail(elementValue) {
    var emailPattern = /^\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/;
    return emailPattern.test(elementValue);
}
function validateEmail2(elementValue) {

    var emailPattern = /(^\d+$)|(^\d+\.\d+$)/;
    return emailPattern.test(elementValue);
}
function validate_form(thisform) {
    with (thisform) {

        if (first_name.value == null || first_name.value == "First Name" || first_name.value == "") {
            alert("The Contact Us form requires a valid First Name, Surname, Company and Email Address, please check and re-submit.");
            first_name.focus()
            return false;
        }
        if (last_name.value == null || last_name.value == "Surname" || last_name.value == "") {
            alert("The Contact Us form requires a valid First Name, Surname, Company and Email Address, please check and re-submit.");
            last_name.focus()
            return false;
        }
        if (company.value == null || company.value == "Company" || company.value == "") {
            alert("The Contact Us form requires a valid First Name, Surname, Company and Email Address, please check and re-submit.");
            company.focus()
            return false;
        }
        if (validateEmail(email.value) == true) {

            var where_is_a = email.value;
            var myValue = where_is_a.substring(0, where_is_a.indexOf('@'));
            //alert (myValue);
            if (myValue.length < 6) {
                if (validateEmail2(myValue) == true) {
                    alert("The email address you have entered is invalid, please check and re-submit.");
                    email.focus();
                    return false;
                }
            }
        }
        else {
            alert("The email address you have entered is invalid, please check and re-submit.");
            email.focus();
            return false;
        }
    }
}

function removeTextFName() {
    $('#first_name').val('');
}

function removeTextSName() {
    $('#last_name').val('');
}

function removeTextCompany() {
    $('#company').val('');
}

function removeTextMppWebsite() {
    $('#URL').val('');
}

function removeTextMppEmail() {
    $('#email').val('');
}

function removeTextPhone() {
    $('#phone').val('');
}

function removeTextDetail() {
    $('#detail').val('');
}

function f_scrollTop() {
    return f_filterResults(
    window.pageYOffset ? window.pageYOffset : 0,
    document.documentElement ? document.documentElement.scrollTop : 0,
    document.body ? document.body.scrollTop : 0
  );
}

function f_filterResults(n_win, n_docel, n_body) {
    var n_result = n_win ? n_win : 0;
    if (n_docel && (!n_result || (n_result > n_docel)))
        n_result = n_docel;
    return n_body && (!n_result || (n_result > n_body)) ? n_body : n_result;
}
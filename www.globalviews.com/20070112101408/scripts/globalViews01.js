
function ToggleEditBilling(frm) {
    if (frm.newBilling.checked) {
        frm.firstNameBilling.readOnly = false;
        frm.lastNameBilling.readOnly = false;
        frm.companyBilling.readOnly = false;
        frm.addressBilling.readOnly = false;
        frm.addressBilling2.readOnly = false;
        frm.cityBilling.readOnly = false;
        frm.stateBilling.disabled = false;
        frm.zipCodeBilling.readOnly = false;
        frm.countryBilling.disabled = false;
        frm.phoneBilling.readOnly = false;
        frm.email.readOnly = false;
    }
    else {
        frm.firstNameBilling.readOnly = true;
        frm.lastNameBilling.readOnly = true;
        frm.companyBilling.readOnly = true;
        frm.addressBilling.readOnly = true;
        frm.addressBilling2.readOnly = true;
        frm.cityBilling.readOnly = true;
        frm.stateBilling.disabled = true;
        frm.zipCodeBilling.readOnly = true;
        frm.countryBilling.disabled = true;
        frm.phoneBilling.readOnly = true;
        frm.email.readOnly = true;
    }
}

function SameAsBilling(frm) {
    if (frm.sameAsBilling.checked) {
        frm.firstNameShipping.value = frm.firstNameBilling.value;
        frm.lastNameShipping.value = frm.lastNameBilling.value;
        frm.companyShipping.value = frm.companyBilling.value;
        frm.addressShipping.value = frm.addressBilling.value;
        frm.addressShipping2.value = frm.addressBilling2.value;
        frm.cityShipping.value = frm.cityBilling.value;
        frm.zipCodeShipping.value = frm.zipCodeBilling.value;
        frm.countryShipping.value = frm.countryBilling.value;
        frm.phoneShipping.value = frm.phoneBilling.value;

		populateState(frm.countryShipping, frm.stateShipping);
        frm.stateShipping.value = frm.stateBilling.value;
        
        frm.firstNameShipping.readOnly = true;
        frm.lastNameShipping.readOnly = true;
        frm.companyShipping.readOnly = true;
        frm.addressShipping.readOnly = true;
        frm.addressShipping2.readOnly = true;
        frm.cityShipping.readOnly = true;
        frm.stateShipping.disabled = true;
        frm.zipCodeShipping.readOnly = true;
        frm.countryShipping.disabled = true;
        frm.phoneShipping.readOnly = true;
    }
    else {
        frm.firstNameShipping.readOnly = false;
        frm.lastNameShipping.readOnly = false;
        frm.companyShipping.readOnly = false;
        frm.addressShipping.readOnly = false;
        frm.addressShipping2.readOnly = false;
        frm.cityShipping.readOnly = false;
        frm.stateShipping.disabled = false;
        frm.zipCodeShipping.readOnly = false;
        frm.countryShipping.disabled = false;
        frm.phoneShipping.readOnly = false;
    }
}


function toggleEditUserField(checkbox) {
	var oper = !checkbox.checked;
	var form = checkbox.form;
	
    if (checkbox.name == "editFirstName") {
    	form.firstName.readOnly = oper;
    }
    else if (checkbox.name == "editLastName") {
    	form.lastName.readOnly = oper;
    }
    else if (checkbox.name == "editCompany") {
    	form.company.readOnly = oper;
    }
    else if (checkbox.name == "editAddress") {
    	form.address.readOnly = oper;
    }
    else if (checkbox.name == "editAddress2") {
    	form.address2.readOnly = oper;
    }
    else if (checkbox.name == "editCountry") {
    	form.country.disabled = oper;
    }
    else if (checkbox.name == "editState") {
    	form.state.disabled = oper;
    }
    else if (checkbox.name == "editCity") {
    	form.city.readOnly = oper;
    }
    else if (checkbox.name == "editZipCode") {
    	form.zipCode.readOnly = oper;
    }
    else if (checkbox.name == "editPhone") {
    	form.phone.readOnly = oper;
    }
    else if (checkbox.name == "editFax") {
    	form.fax.readOnly = oper;
    }
    else if (checkbox.name == "editTaxId") {
    	form.taxId.readOnly = oper;
    }
    else if (checkbox.name == "editPassword") {
    	form.password.readOnly = oper;
    }
    else if (checkbox.name == "editEmail") {
    	form.email.readOnly = oper;
    }
    else if (checkbox.name == "editFlagshipId") {
    	form.flagshipId.readOnly = oper;
    }
    else if (checkbox.name == "editLevel") {
    	form.level.disabled = oper;
    }
}


function setValues(){
if (self.document.frmmain.shipsame.checked == true)
{
    self.document.frmmain.shipprefix.options[self.document.frmmain.prefix.selectedIndex].selected = true;
	self.document.frmmain.shipfirstname.value = self.document.frmmain.firstname.value;
	self.document.frmmain.shiplastname.value = self.document.frmmain.lastname.value;
	self.document.frmmain.shipaddress1.value = self.document.frmmain.address1.value;
	self.document.frmmain.shipaddress2.value = self.document.frmmain.address2.value;
	self.document.frmmain.shippostalcode.value = self.document.frmmain.postalcode.value;
	self.document.frmmain.shipcity.value = self.document.frmmain.city.value;
	self.document.frmmain.shipcountryid.options[self.document.frmmain.countryid.selectedIndex].selected = true;
	self.document.frmmain.shipstateprovid.options[self.document.frmmain.stateprovid.selectedIndex].selected = true;
	shipcitylist=document.frmmain.shipcityid;
	shipcitylist.options[shipcitylist.options.length] = new Option(document.frmmain.cityid[document.frmmain.cityid.selectedIndex].text, document.frmmain.cityid[document.frmmain.cityid.selectedIndex].value);
	shipcitylist.selectedIndex=shipcitylist.options.length-1
	}
else {
    self.document.frmmain.shipprefix.options[0].selected = true;
	self.document.frmmain.shipfirstname.value = "";
	self.document.frmmain.shiplastname.value = "";
	self.document.frmmain.shipaddress1.value = "";
	self.document.frmmain.shipaddress2.value = "";
	self.document.frmmain.shipcity.value = "";
	self.document.frmmain.shipcityid.options[0].selected = true;
	self.document.frmmain.shipstateprovid.options[0].selected = true;
	self.document.frmmain.shippostalcode.value = "";
	}
}
function setccdisable(){
	self.document.frmmain.custccnumber.disabled = true;
	self.document.frmmain.custccexpire.disabled = true;
	self.document.frmmain.custnameoncard.disabled = true;
}
function setccenable(){
	self.document.frmmain.custccnumber.disabled = false;
	self.document.frmmain.custccexpire.disabled = false;
	self.document.frmmain.custnameoncard.disabled = false;
	}

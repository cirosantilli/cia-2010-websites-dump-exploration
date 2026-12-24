function career_submit()
{
	var frmName=document.frmCareer;
	var err_msg="";
	var num=/^[0-9]+$/;
	var letters=/^[a-zA-Z]+$/;
	if(frmName.location1.selectedIndex==0)
	{
		err_msg+="- Office Location is Required.\n";
	}
	if(frmName.position.selectedIndex==0)
	{
		err_msg+="- Position is Required.\n";
	}
	if(frmName.fname.value=="")
	{
		err_msg+="- First Name is Required.\n";
	}
	else if(letters.test(frmName.fname.value)==false)
	{
		err_msg+="- First Name should be characters.\n";
		frmName.fname.value="";
	}
	if(frmName.lname.value=="")
	{
		err_msg+="- Last Name is Required.\n";
	}
	else if(letters.test(frmName.lname.value)==false)
	{
		err_msg+="- Last Name should be characters.\n";
		frmName.lname.value="";
	}
	if(frmName.address.value=="")
	{
		err_msg+="- Address is Required.\n";
	}
	if(frmName.city.value=="")
	{
		err_msg+="- City is Required.\n";
	}
	if(frmName.state.selectedIndex==0)
	{
		err_msg+="- State is Required.\n";
	}
	if(frmName.zip.value=="")
	{
		err_msg+="- Zip code is Required.\n";
	}
	else if(num.test(frmName.zip.value)==false)
	{
		err_msg+="- Zip Code should be numeric.\n";
		frmName.zip.value="";
	}
	if(frmName.phone.value=="")
	{
		err_msg+="- Phone Number is Required.\n";
		frmName.phone.value="";
	}
	var mail_pattern=/^\w+([\._-]?\w+)*@\w+([\._-]?\w+)*(\.\w{2,3})+$/;
	if(frmName.email.value=="")
	{
		err_msg+="- Email Id is Required.\n";
	}
	else if(mail_pattern.test(frmName.email.value)==false)
	{
		err_msg+="- Invalid Email Address.\n";
		frmName.email.value="";
	}
	if(err_msg!="")
	{
		alert("Please Correct the following Errors:\n\n"+err_msg);
		return false;
	}
	return true;

}
function submit_cast()
{
	/*if(frmCastSubmit.aname.value=="")
	{
		alert("Enter Your Name");
		frmCastSubmit.aname.focus();
		return false;
	}
	var arg=/[^0-9]/g;
	if(arg.test(frmCastSubmit.phone.value)==true)
	{
		alert("Phone Number Must be Numeric");
		frmCastSubmit.phone.value=="";
		frmCastSubmit.phone.focus();
	}
	if(frmCastSubmit.email.value!="")
	{
		if(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(frmCastSubmit.email.value)==false)
		{
			alert("Your Email is Invalid: Please Re-Enter");
			frmCastSubmit.email.value=="";
			frmCastSubmit.email.focus();
			return false;
		}
	}
	if(!frmCastSubmit.casting_gender.checked)
	{
		alert("Please Select a Gender");
		return false;
	}*/
	if(frmCastSubmit.client_name.value=="")
	{
		alert("Enter Client Name");
		frmCastSubmit.client_name.focus();
		return false;
	}
	if(frmCastSubmit.casting_phone.value=="")
	{
		alert("Enter Casting Phone Number");
		frmCastSubmit.casting_phone.focus();
		return false;
	}
	if(frmCastSubmit.casting_email.value=="")
	{
		alert("Enter Casting Email");
		frmCastSubmit.casting_email.focus();
		return false;
	}
	if(frmCastSubmit.casting_email.value!="")
	{
		if(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(frmCastSubmit.casting_email.value)==false)
		{
			alert("Your Casting Email is Invalid: Please Re-Enter");
			frmCastSubmit.casting_email.value=="";
			frmCastSubmit.casting_email.focus();
			return false;
		}
	}
	if(frmCastSubmit.casting_country.value==0)
	{
		alert("Please Select Casting Country");
		frmCastSubmit.casting_country.focus();
		return false;
	}
	if(frmCastSubmit.casting_city.value=="")
	{
		alert("Please Enter Your Casting City");
		frmCastSubmit.casting_city.focus();
		return false;
	}
	if(frmCastSubmit.casting_state.value==0)
	{
		alert("Please Select Casting State");
		frmCastSubmit.casting_state.focus();
		return false;
	}
	if(frmCastSubmit.dobYY.value=="" || frmCastSubmit.dobMM.value=="" || frmCastSubmit.dobDD.value=="")
	{
		alert("Please Select a Submission From Year,Month and Day");
		return false;
	}
	if(frmCastSubmit.dobYY1.value=="" || frmCastSubmit.dobMM1.value=="" || frmCastSubmit.dobDD1.value=="")
	{
		alert("Please Select a Submission To Year,Month and Day");
		return false;
	}
	if(frmCastSubmit.project_title.value=="")
	{
		alert("Please Enter Project Title");
		frmCastSubmit.project_title.focus();
		return false;
	}
	if(frmCastSubmit.project_details.value=="")
	{
		alert("Please Enter Project Details");
		frmCastSubmit.project_details.focus();
		return false;
	}
}	

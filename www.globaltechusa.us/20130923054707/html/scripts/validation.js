
 function enableshipdiv() {

              if (jQuery("#shipcheckbox").attr("checked")) {

                  jQuery("#shipping_div").hide();


              } else {

               jQuery("#shipping_div").show();

              }

          }
function validateresetform(){

    if(jQuery('#password').val()=='')
    {
        alert('Please Enter valid password');
        jQuery("#password").focus();
        return false;
    }

    if(jQuery('#password').val()!=jQuery('#confirm_password').val())
    {
        alert('Password Confirmation is not matching');
        jQuery("#password").focus();
        return false;
    }
}
function validatereisterform(){

   
   
   if(!isValidEmailAddress(jQuery("#email").val()))
	{
            alert('Please Enter valid Email Address');
            jQuery("#email").focus();
            return false;
        }

    if(jQuery('#password').val()=='')
    {
        alert('Please Enter valid password');
       jQuery("#password").focus();
        return false;
    }

    if(jQuery('#password').val()!=jQuery('#confirm_password').val())
    {
        alert('Password Confirmation is not matching');
       jQuery("#password").focus();
        return false;
    }

    if(jQuery('#cc_type').val()=='--')
    {
        alert('Please Select Payment Method');
       jQuery("#cc_type").focus();
        return false;
    }

    if(jQuery('#Billing_firstname').val()=='')
    {
        alert('Please Enter Billing First Name');
       jQuery("#Billing_firstname").focus();
        return false;
    }
     if(jQuery('#Billing_lastname').val()=='')
    {
        alert('Please Enter Billing Last Name');
       jQuery("#Billing_lastname").focus();
        return false;
    }
    if(jQuery('#bill_country').val()=='')
    {
        alert('Please select  billing country');
       jQuery("#bill_country").focus();
        return false;
    }
     if(jQuery('#bill_phone').val()=='')
    {
        alert('Please Enter Billing Phone Number');
       jQuery("#bill_phone").focus();
        return false;
    }

     if(jQuery('#bill_address').val()=='')
    {
        alert('Please Enter Billing Address');
       jQuery("#bill_address").focus();
        return false;
    }
     if(jQuery('#bill_city').val()=='')
    {
        alert('Please Enter Billing City');
       jQuery("#bill_city").focus();
        return false;
    }

    if(!jQuery('#shipcheckbox').is(':checked'))
    {
            if(jQuery('#Shipping_first_name').val()=='')
            {
                alert('Please Enter Shipping First Name');
               jQuery("#Shipping_first_name").focus();
                return false;
            }
             if(jQuery('#Shipping_last_name').val()=='')
            {
                alert('Please Enter Shipping Last Name');
               jQuery("#Shipping_last_name").focus();
                return false;
            }

            if(jQuery('#ship_country').val()=='')
            {
                alert('Please select  shipping country');
               jQuery("#ship_country").focus();
                return false;
            }
             if(jQuery('#Shipping_phone').val()=='')
            {
                alert('Please Enter Shipping Phone Number');
               jQuery("#Shipping_phone").focus();
                return false;
            }

             if(jQuery('#Shipping_address').val()=='')
            {
                alert('Please Enter Shipping Address');
               jQuery("#Shipping_address").focus();
                return false;
            }
             if(jQuery('#Shipping_city').val()=='')
            {
                alert('Please Enter Shipping City');
               jQuery("#Shipping_city").focus();
                return false;
            }

       
    }

   if(jQuery('#agreeterms').is(':checked'))
    {
       
        return true;
    }
    else
        {
             alert('Please read and select checkbox to acknowledge privacy policy and user agreement.');
           return false;
        }

}
function CheckRMAForm(){


    if(jQuery('#name').val()=='')
    {
        alert('Please Enter Name');
       jQuery("#name").focus();
        return false;
    }


    if(!isValidEmailAddress(jQuery("#email").val()))
	{
            alert('Please Enter valid Email Address');
            jQuery("#email").focus();
            return false;
        }

     if(jQuery('#phone').val()=='')
    {
        alert('Please Enter Phone Number');
       jQuery("#phone").focus();
        return false;
    }

     if(jQuery('#address').val()=='')
    {
        alert('Please Enter  Address');
       jQuery("#address").focus();
        return false;
    }
     

    if(jQuery('#city').val()=='')
    {
        alert('Please Enter  City');
       jQuery("#city").focus();
        return false;
    }

    if(jQuery('#country').val()=='')
    {
        alert('Please select  country');
       jQuery("#country").focus();
        return false;
    }

    if(jQuery('#sku').val()=='')
    {
        alert('Please Enter  SKU #');
       jQuery("#sku").focus();
        return false;
    }

    if(jQuery('#quantity').val()=='')
    {
        alert('Please Enter  Quantity');
       jQuery("#quantity").focus();
        return false;
    }
    if(jQuery('#order_number').val()=='')
    {
        alert('Please Enter  Order number');
       jQuery("#order_number").focus();
        return false;
    }

    if(jQuery('#comment').val()=='')
    {
        alert('Please Enter Reason for Return');
       jQuery("#comment").focus();
        return false;
    }
    



    
}

function userAgreement(){
      if(jQuery('#agreeterms').is(':checked'))
    {

        return true;
    }
    else
        {
             alert('Please read and select checkbox to acknowledge privacy policy and user agreement.');
           return false;
        }

}


function isValidEmailAddress(emailAddress) {
	var pattern = new RegExp(/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i);
	return pattern.test(emailAddress);
	}

function validatedealalerts(){



    if(jQuery('#name').val()=='')
    {
        alert('Please Enter  Name');
       jQuery("#name").focus();
        return false;
    }
    else if(jQuery('#companyname').val()=='')
    {
        alert('Please Enter Company Name');
       jQuery("#companyname").focus();
        return false;
    }

    else if(jQuery('#country').val()=='')
    {
        alert('Please Enter Country');
       jQuery("#country").focus();
        return false;
    }

 else if(!isValidEmailAddress(jQuery("#email").val()))
	{
            alert('Please Enter valid Email Address');
            jQuery("#email").focus();
            return false;
        }


      else  if (!isCheckedById("option"))
        {
                alert ("Please Fill all requirred fields");
                return false;
        }
        else if (!isCheckedById("mainbusiness"))
        {
                alert ("Please Fill all requirred fields");
                return false;
        }
        else
        {
                return true; //submit the form
        }



}

function validatepartsquotation(){



    if(jQuery('#name').val()=='')
    {
        alert('Please Enter  Name');
       jQuery("#name").focus();
        return false;
    }
    else if(jQuery('#companyname').val()=='')
    {
        alert('Please Enter Company Name');
       jQuery("#companyname").focus();
        return false;
    }

  

 else if(!isValidEmailAddress(jQuery("#email").val()))
	{
            alert('Please Enter valid Email Address');
            jQuery("#email").focus();
            return false;
        }


        else if(jQuery('#partsrequirement').val()=='')
       {
        alert('Please select parts requirement');
       jQuery("#partsrequirement").focus();
         return false;
       }

        else if(jQuery('#brand').val()=='')
       {
        alert('Please Enter brand');
       jQuery("#brand").focus();
         return false;
       }

        else if(jQuery('#modelno').val()=='')
       {
        alert('Please Enter model number');
       jQuery("#modelno").focus();
         return false;
       }

            else
        {
                return true; //submit the form
        }



}

function validateprojectlamp(){



    if(jQuery('#name').val()=='')
    {
        alert('Please Enter  Name');
       jQuery("#name").focus();
        return false;
    }
    else if(jQuery('#companyname').val()=='')
    {
        alert('Please Enter Company Name');
       jQuery("#companyname").focus();
        return false;
    }



 else if(!isValidEmailAddress(jQuery("#email").val()))
	{
            alert('Please Enter valid Email Address');
            jQuery("#email").focus();
            return false;
        }

        else if(jQuery('#brand').val()=='')
       {
        alert('Please Enter brand');
       jQuery("#brand").focus();
         return false;
       }

        else if(jQuery('#modelno').val()=='')
       {
        alert('Please Enter model number');
       jQuery("#modelno").focus();
         return false;
       }

            else
        {
                return true; //submit the form
        }



}





function validatefeedback(){



    if(jQuery('#name').val()=='')
    {
        alert('Please Enter  Name');
       jQuery("#name").focus();
        return false;
    }
   
 else if(!isValidEmailAddress(jQuery("#email").val()))
	{
            alert('Please Enter valid Email Address');
            jQuery("#email").focus();
            return false;
        }


        else if(jQuery('#related').val()=='')
       {
        alert('Please select feedback related to');
       jQuery("#related").focus();
         return false;
       }

        else if(jQuery('#reply').val()=='')
       {
        alert('Please select reply option');
       jQuery("#reply").focus();
         return false;
       }

        else if(jQuery('#comment').val()=='')
       {
        alert('Please Enter comments');
       jQuery("#comment").focus();
         return false;
       }

         else
        {
                return true; //submit the form
        }



}


function isCheckedById(id)
    {
        var checked = jQuery("input[@id="+id+"]:checked").length;
        if (checked == 0)
        {
            return false;
        }
        else
        {
            return true;
        }
    } 
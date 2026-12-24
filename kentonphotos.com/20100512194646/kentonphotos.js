function updateColour(colour,desc)
{
colour1.style.backgroundColor = colour;
stockdetails2.colour1.value = desc;
}

function updateColour2(colour,desc)
{
colour2.style.backgroundColor = colour;
stockdetails2.colour2.value = desc;
}

function update_cart (no_of_items)
{
  if(no_of_items != null)
  {
  if (parent.document.getElementById('main_div2'))
  {
  parent.document.getElementById('main_div2').innerHTML=no_of_items + " Item(s)";
  }
  if (!parent.document.getElementById('main_div2'))
  {
  alert('unable to update cart');
  }
  }
}

function cartId(cartIdr)
{
//cartIdr=Math.floor(Math.random()*99999999);
var kp_order = "KentonPhotos Cart No: ";
document.writeln("<input type='hidden' name='cartId' value='"+cartIdr+"'/>");

document.writeln("<input type='hidden' name='cart_desc' value='"+kp_order + cartIdr+"'/>");
}

function load_content ()
{
  if (parent.document.getElementById('main_div'))
  {
    parent.document.getElementById('main_div').innerHTML=document.getElementById('inner_frame').innerHTML;
  }
  if (!parent.document.getElementById('main_div'))
  {
  alert('unable to load form');
    window.location=('index.html') ;
  }
}

function SetItem(itemCode)
{
  //window.secret_cart_submit.item.value = itemCode;
  secret_cart_submit.item.value = itemCode;
  //window.secret_cart_submit.submit();
  //window.secret_cart_submit.submit();
}

function SetItem2(itemCode, form,two_tone,bFullCheck)
{
  //update_cart ();
  if(bFullCheck == 1)
  {
    if(stockdetails2.colour1.value == "0")
    {
      alert('Please choose a colour before adding the product to the cart');
      return false;
    }
    if(two_tone == 1)
    {
      if(stockdetails2.colour2.value == "0")
      {
        alert('Please choose a colour for boths tones before adding the product to the cart');
        return false;
      }
    }
  }
  stockdetails2.item.value = itemCode;
  form.submit();
  //close();
}

function AddToShoppingCart2()
{
  //window.secret_cart_submit.submit();
  secret_cart_submit.submit();
  //window.location.reload();
}

function kiran(test)
{
alert(test);
}

function MM_openBrWindow(theURL,winName,features)
{ //v2.0
	//var w = window.open(theURL,winName,features);
        var w = open(theURL,winName,features);
        w.focus();
}

function MM_swapImage()
            {
            var i, j = 0, x ,a = MM_swapImage.arguments;
            document.MM_sr = new Array;
            for(i = 0; i < (a.length - 2); i += 3)
            if ((x = MM_findObj(a[i])) != null)
            {
            document.MM_sr[j++] = x;
            if(!x.oSrc)
            x.oSrc = x.src;
            x.src = a[i + 2];
            }
            }

function MM_findObj(n, d)
            {
            var p,i,x;
            if(!d)
            d = document;
            if((p = n.indexOf("?")) > 0 && parent.frames.length)
            {
            d = parent.frames[n.substring(p + 1)].document;
            n = n.substring(0,p);
            }
            if(!(x = d[n]) && d.all)
            x = d.all[n];
            for (i = 0; !x && i < d.forms.length; i++)
            x = d.forms[i][n];
            for(i = 0; !x && d.layers && i < d.layers.length; i++)
            x = MM_findObj(n,d.layers[i].document);
            if(!x && d.getElementById)
            x = d.getElementById(n);
            return x;
            }

function MM_swapImage()
            {
            var i, j = 0, x ,a = MM_swapImage.arguments;
            document.MM_sr = new Array;
            for(i = 0; i < (a.length - 2); i += 3)
            if ((x = MM_findObj(a[i])) != null)
            {
            document.MM_sr[j++] = x;
            if(!x.oSrc)
            x.oSrc = x.src;
            x.src = a[i + 2];
            }
            }

function updateSuggestDateTime(day,month,year,time,app)
{

  timeComponent = "Time" + app;
  dateComponent = "Date" + app;
  date = day.value + " / " + month.value + " / " + year.value;

  if (document.getElementById)
  {
    document.getElementById(timeComponent).value = time.value;
    document.getElementById(dateComponent).value = date;
  }
}


function updateDateTime(day,month,year,time)
{
beautyappointments.calSelectedDate.value = day.value;
beautyappointments.tbSelMonth.value = month.value;
beautyappointments.tbSelYear.value = year.value;
beautyappointments.tbSelTime.value = time.value;
}

function CheckNameAndAddress()
{
  check1=0;
  check1=orderdetails.name.value;if (check1==''){alert("Please enter your name");return false}
  if(orderdetails.name.value.length <= 1)
  {
    alert("Please enter your name");return false;
  }
  check1=orderdetails.address.value;if (check1==''){alert("Please enter your address details");return false;}


  if(orderdetails.address.value.length <= 2)
  {
    alert("Please enter your address details");
    return false;
  }
  check1=orderdetails.postcode.value;if (check1==''){alert("Please enter your postcode");return false}
  check1=orderdetails.tel.value;if (check1==''){alert("Please enter your telephone number");return false}
  check1=orderdetails.email.value;if (check1==''){alert("Please enter your email address");return false}
  check1=orderdetails.MC_delvName.value;if (check1==''){alert("Please enter a name for your delivery");return false}
  check1=orderdetails.MC_delvAddress.value;if (check1==''){alert("Please enter an address for your delivery");return false}
  check1=orderdetails.MC_delvPostcode.value;if (check1==''){alert("Please enter a postcode for your delivery");return false}

  return true;
}

function UseSameDetails(useShoppersDetails)
{
  if(useShoppersDetails==true)
  {
    orderdetails.MC_delvName.value= orderdetails.name.value;
    orderdetails.MC_delvAddress.value= orderdetails.address.value;
    orderdetails.MC_delvPostcode.value= orderdetails.postcode.value;
    orderdetails.MC_DeliveryTel.value= orderdetails.tel.value;
  }
  if(useShoppersDetails==false)
  {
    orderdetails.MC_delvName.value="";
    orderdetails.MC_delvAddress.value="";
    orderdetails.MC_delvPostcode.value="";
    orderdetails.MC_DeliveryTel.value="";
  }
}

function updateFoundVia()
{
  if(orderdetails.foundVia.value != "Other")
  {
    orderdetails.MC_foundVia.value = orderdetails.foundVia.value;
    orderdetails.MC_foundVia.disabled = true;
    orderdetails.MC_foundVia.style.display='none';
  }
  else
  {
    orderdetails.MC_foundVia.value='';
    orderdetails.MC_foundVia.disabled = false;
    orderdetails.MC_foundVia.style.display = '';
  }
}

function CheckDetailsAndUpdateStock(registered)
{
if(CheckNameAndAddress() == false)
{
return false;
}

if(orderdetails.MC_foundVia.value.length <= 0)
  {
    //window.alert("Please tells us how you heard about us");return false
    alert("Please tells us how you heard about us");return false
  }
if(registered==0)
{
  if(orderdetails.terms_conditions.checked != true)
    {
    alert("You must agree to the terms and conditions");return false
    //window.alert("You must agree to the terms and conditions");return false
    }
}
return true;
}

function checkNewDateDetails()
{
  check1=0;
  for (var i=0; i < document.beautyappointments.AppointmentGroup.length; i++)
  {
    if (document.beautyappointments.AppointmentGroup[i].checked)
    {
      var rad_val = document.beautyappointments.AppointmentGroup[i].value;
      if (rad_val!='' && rad_val!=null)
      {
        check1 = 1; //time date has been set
        alert(rad_val);
      }
    }
  }

  if (check1==0)
  {
    alert("You must select a new appointment date and time from the suggested list or resubmit a new appointment date and time");
    return false;
  }

return true;
}



function setApproveAction(acc_no)
{
  trade.action = "/ApprovedTradeAcc?acc_no="+acc_no;
  trade.submit();
}

function setRejectAction(acc_no)
{
  trade.action = "/RejectedTradeAcc?acc_no="+acc_no;
  trade.submit();
}



function setOrderDetailsPlaceOrderAction(registered)
{
  if(CheckDetailsAndUpdateStock(registered) == true)
    {
      orderdetails.action = "/OrderConfirmation";

      orderdetails.target="cont";
      orderdetails.submit();
    }
    else
      return false;

}

function setOrderDetailsContinueShoppingAction()
{
  orderdetails.action = "/Products";

      orderdetails.target="cont";
      orderdetails.submit();

}

function setConfirmBookingAction(bookingNo)
{
  confirm_reject_bookings_form.action = "/ConfirmBooking?Booking_Number=" + bookingNo;
  confirm_reject_bookings_form.submit();
}

function EnableDefaultDelivery(enable)
{
  registration.daddress1.disabled = enable;
  registration.daddress2.disabled = enable;
  registration.daddress3.disabled = enable;
  registration.dpostcode.disabled = enable;

  registration.daddress1.value = registration.baddress1.value;
  registration.daddress2.value = registration.baddress2.value;
  registration.daddress3.value = registration.baddress3.value;
  registration.dpostcode.value = registration.bpostcode.value;

}

function checkDetails()
{
  check1=0;

check1=registration.forename.value;if (check1==''){alert("Please enter your forename");return false}
  check1=registration.surname.value; if (check1=='') {alert("Please enter your surname");return false}
  check1=registration.email.value; if (check1=='') {alert("Please enter your email address");return false}
  check1=registration.password1.value; if (check1=='') {alert("Please enter your password");return false}
  check1=registration.password2.value; if (check1=='') {alert("Please re-enter your password");return false}
  check1=registration.baddress1.value; if (check1=='') {alert("Please enter your address details");return false}
  check1=registration.baddress2.value; if (check1=='') {alert("Please enter your address details");return false}
  check1=registration.baddress3.value; if (check1=='') {alert("Please enter your address details");return false}
  check1=registration.bpostcode.value; if (check1=='') {alert("Please enter your postcode");return false}
  check1=registration.telephone.value; if (check1=='') {alert("Please enter your telephone number");return false}
  check1=registration.daddress1.value; if (check1=='') {alert("Please enter your default delivery details");return false}
  check1=registration.daddress2.value; if (check1=='') {alert("Please enter your default delivery details");return false}
  check1=registration.daddress3.value; if (check1=='') {alert("Please enter your default delivery details");return false}
  check1=registration.dpostcode.value; if (check1=='') {alert("Please enter your default delivery details");return false}

  if(registration.password1.value != registration.password2.value)
  {
//    window.alert("Your passwords do not match");return false
    alert("Your passwords do not match");return false
  }
  if(registration.terms_conditions.checked != true)
  {
    //window.alert("You must agree to the terms and conditions");return false
    alert("You must agree to the terms and conditions");return false
  }

  if(registration.trade_account.checked == true)
  {
    alert("You have applied for a trade account. You will soon receive an email to confirm your registration details, your will receive a seperate email once we have approved your trade account.");
  }
  else
  //alert("You will soon receive an email to confirm your registration details and details of your sign up discount code");
  alert("You will soon receive an email to confirm your registration details");
}

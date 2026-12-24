function  validation()
        {
		
	if(document.contactform.name.value=="")
            {
                alert("Please enter your name");
                document.contactform.focus();
                return false;
            }           
             if(document.contactform.email.value=="" )
            {
                alert("Please enter your email id");
                document.contactform.focus();
                return false;
            }
                      
          return document.contactform.submit();
        }
function  validation()
        {
		
	if(document.contactform.name.value.trim()=="")
            {
                alert("Please enter your name");
                document.contactform.focus();
                return false;
            }           
             if((document.contactform.email.value).trim()=="" )
            {
                alert("Please enter your email id");
                document.contactform.focus();
                return false;
            }
                      
          return document.contactform.submit();
        }
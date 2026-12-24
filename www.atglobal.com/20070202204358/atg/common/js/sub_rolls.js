<!--

        browser = (((navigator.appName == "Netscape") && (parseInt(navigator.appVersion) >= 3 )) || ((navigator.appName == "Microsoft Internet Explorer") && (parseInt(navigator.appVersion) >= 4 )))

        if ( browser) {
                normal = new MakeArray(7)
                over = new MakeArray(7)
                blurb = new MakeArray(8)

                normal[1].src = "../images/buttons/button1.gif"
                normal[2].src = "../images/buttons/button2.gif"
                normal[3].src = "../images/buttons/button3.gif"
                normal[4].src = "../images/buttons/button4.gif"
                normal[5].src = "../images/buttons/button5.gif"
                normal[6].src = "../images/buttons/button6.gif"
                normal[7].src = "../images/buttons/button7.gif"
  
         
                over[1].src = "../images/buttons/button1_ovr.gif"
                over[2].src = "../images/buttons/button2_ovr.gif"
                over[3].src = "../images/buttons/button3_ovr.gif"
                over[4].src = "../images/buttons/button4_ovr.gif"
                over[5].src = "../images/buttons/button5_ovr.gif"
                over[6].src = "../images/buttons/button6_ovr.gif"
                over[7].src = "../images/buttons/button7_ovr.gif"

                                        
                blurb[1] = "About Us"
                blurb[2] = "Products & Services"
                blurb[3] = "Demo Area"
                blurb[4] = "News"
                blurb[5] = "Customer Area"
                blurb[6] = "Partner Area"
                blurb[7] = "Contact"

                blurb[8] = "@Global Best-In-Class Claims Management Software"
                
                                                
                }
                

      function MakeArray(n) {

              this.length = n

              for (var i = 1; i<=n; i++) {

                      this[i] = new Image()

                      }

              return this

      }

        function msover(num) {

                        if ( browser) { 
                                loadImage = "Image" + num;
                                document.images[loadImage].src = over[num].src
                                window.status = blurb[num]

                                
                                                        }

                }



        function msout(num) {

                        if ( browser) {
                                        loadImage = "Image" + num;
                                        document.images[loadImage].src = normal[num].src
                                        window.status = blurb[8]

                        }                   

                }

	var NewWindow=null;

	function ShowImage(ImgSource,ImgWidth,ImgHeight,Title,Text) { 
		var WinLeft=0, WinTop=0;
	
	 	window.status='Click Here';
	   	if (NewWindow) {
			NewWindow.close();
		}
	
		if (navigator.appName == "Netscape") {
			WinLeft=new String((window.screen.availWidth-ImgWidth)/2);
			WinTop=new String((window.screen.availHeight-ImgHeight)/2);
		}else{
			WinLeft=new String((window.screen.availWidth-ImgWidth)/2);
			WinTop=new String((window.screen.availHeight-ImgHeight)/2);
		}
		var WinAppearence = 'scrollbars=no,width='+(ImgWidth)+',height='+(ImgHeight)+',top='+WinTop+',left='+WinLeft;
		var Hypertext = '<html><head><title>'+ Title +'</title><base href="'+location.href+'"></head><body leftmargin="0" topmargin="0" marginwidth="0" marginheight="0" bgcolor="#ffffff"><img width="' + ImgWidth + '" height="' + ImgHeight + '" src="' + ImgSource + '" border="0" alt="' + Title + '"><p style="font-family: Arial; font-size: 12px;">'+ Text +'</body></html>';
		
	   NewWindow=window.open( '','NewWindow',WinAppearence);
	   NewWindow.document.writeln(Hypertext);
	   NewWindow.focus();
	}

// -->

<!--

        browser = (((navigator.appName == "Netscape") && (parseInt(navigator.appVersion) >= 3 )) || ((navigator.appName == "Microsoft Internet Explorer") && (parseInt(navigator.appVersion) >= 4 )))

        if ( browser) {
                normal = new MakeArray(7)
                over = new MakeArray(7)
                blurb = new MakeArray(8)

                normal[1].src = "images/buttons/button1.jpg"
                normal[2].src = "images/buttons/button2.jpg"
                normal[3].src = "images/buttons/button3.jpg"
                normal[4].src = "images/buttons/button4.jpg"
                normal[5].src = "images/buttons/button5.jpg"
                normal[6].src = "images/buttons/button6.jpg"
                normal[7].src = "images/buttons/button7.jpg"
  
         
                over[1].src = "images/buttons/button1_ovr.jpg"
                over[2].src = "images/buttons/button2_ovr.jpg"
                over[3].src = "images/buttons/button3_ovr.jpg"
                over[4].src = "images/buttons/button4_ovr.jpg"
                over[5].src = "images/buttons/button5_ovr.jpg"
                over[6].src = "images/buttons/button6_ovr.jpg"
                over[7].src = "images/buttons/button7_ovr.jpg"

                                        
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

// -->

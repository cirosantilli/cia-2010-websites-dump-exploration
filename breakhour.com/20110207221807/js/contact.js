       var tmpBug;
           function thanks(s){

           }
           var sendCnt=0;
           var tmpBugId;
           function sendMail(){
               if(sendCnt>1000){
                   sendCnt-=4;

                   tmpBug.style.width=(sendCnt-1000)+"px";

                   if(sendCnt<1288){
                       sendCnt=168;
                       var id=sid();

                       dc(tmpBug.parentNode,"<img src='img/env.jpg' with='288' height='168' id='"+id+"'   >");
                       tmpBug=di(id);
                   }
                    setTimeout(sendMail,5);
               }
               else if(sendCnt>=50){
                   var m=Math.floor((168-sendCnt)/2);
                   tmpBug.style.marginTop=m+"px";
                   tmpBug.height=sendCnt;
                   tmpBug.width=288;
                   sendCnt-=2;
                   setTimeout(sendMail,20);
               }
               else if(sendCnt>=0){
                   tmpBug.height=sendCnt;
                   tmpBug.width=288-4*(50-sendCnt);
                   var m=Math.floor((168-sendCnt)/2);
                   tmpBug.style.marginTop=m+"px";
                   var m1=Math.floor((50-sendCnt)/2);
                   tmpBug.style.marginLeft=m1+"px";

                   sendCnt-=2;
                   setTimeout(sendMail,20);
               }
               else{
                    dc(tmpBug.parentNode,'<textarea style="overflow:auto;width:800px;height:168px;" id="'+tmpBugId+'" ></textarea>');
               }

           }


            function bug(){
                var e=di("bug");
                var t=e.options[e.selectedIndex].value+" "+di("bugText").value;
                UserAPI.bug(t,thanks);
                tmpBug=di("bugText");
                tmpBugId="bugText";
                sendCnt=1800;
                sendMail();
            //
            }
            function relation(){
                tmpBug="relationText";
                var e=di("relationEmails");
                //yl();
                tmpBug=di("relationText");
                UserAPI.bug(e.value+" "+tmpBug.value,thanks);
                tmpBugId="relationText";
                sendCnt=1800;
                sendMail();

            }
//all left 36 px
function jumpLang(f, t){
  var url = window.location.href;
  url = url.replace(f, t);
  window.location.href = url;
}
 
 function MM_findObj(n, d) { //v4.01 
   var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) { 
     d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);} 
   if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n]; 
   for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document); 
   if(!x && d.getElementById) x=d.getElementById(n); return x; 
 } 
  
 function MM_showHideLayers() { //v6.0 
   var i,p,v,obj,args=MM_showHideLayers.arguments; 
   for (i=0; i<(args.length-2); i+=3) if ((obj=MM_findObj(args[i]))!=null) { v=args[i+2]; 
     if (obj.style) { obj=obj.style; v=(v=='show')?'visible':(v=='hide')?'hidden':v; } 
     obj.visibility=v; } 
 } 
  
 

document.write(' <table width="774" height="30" border="0" cellpadding="0" cellspacing="0"> ');
document.write('   <tr> ');
document.write('                 <td background="images/main_menu_bar.gif"><table width="99%"  border="0" align="left" cellpadding="0" cellspacing="0"> ');
document.write('                   <tr> ');
document.write('                     <td align="right" valign="middle"> ');
document.write('                         <div align="right" class="main_buttons"><a href="../index.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'hide\')"> ');
document.write('                           Home</a><span class="main_buttons1">&nbsp;<span class="bottom_buttons_dots">::</span>&nbsp;</span><a href="corporate_info_background.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'show\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'show\')">Corporate  ');
document.write('                           Information</a>  ');
document.write('                            ');
document.write('               <div id="corpinfo" style="position:absolute; width:170px; z-index:2; left: 306px; top: 154px; background-color: #999999; layer-background-color: #999999; border: 1px none #000000;; visibility: hidden">  ');
document.write('                 <table width="166" border="0" cellspacing="0" cellpadding="2"> ');
document.write('                                 <tr> ');
document.write('                                   <td><a href="corporate_info_chairman.html" target="_parent" class="sub_buttons">- ');
document.write('                                       Profile of Group\'s Chairman</a></td> ');
document.write('                                 </tr> ');
document.write('                                 <tr> ');
document.write('                                   <td><a href="corporate_info_background.html" target="_parent" class="sub_buttons">- ');
document.write('                                       Corporate Background</a></td> ');
document.write('                                 </tr> ');
document.write('                               </table> ');
document.write('                       </div> ');
document.write('                              ');
document.write('                           <span class="bottom_buttons_dots">::</span>&nbsp;<a href="business_overview.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'hide\')">Business Overview</a> ');
document.write('                           <a href="index.html"></a>&nbsp;<span class="bottom_buttons_dots">::</span>&nbsp;<a href="investor_relations_sheet.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'show\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'show\')">Investor  ');
document.write('                           Relations</a> &nbsp;<a href="newsletter_index.html"></a>  ');
document.write('                            ');
document.write('               <div id="investrelate" style="position:absolute; width:145px; z-index:3; left: 558px; top: 154px; background-color: #999999; layer-background-color: #999999; border: 1px none #000000; visibility: hidden;">  ');
document.write('                 <table width="141" height="80" border="0" cellpadding="2" cellspacing="0"> ');
document.write('                                         <tr> ');
document.write('                                           <td height="3"></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"> ');
document.write('                                             <div align="left"><a href="investor_relations_sheet.html" target="_parent" class="sub_buttons">- ');
document.write('                                                 Fact Sheet</a></div></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"><div align="left"><a href="investor_relations_governance.html" target="_parent" class="sub_buttons">- ');
document.write('                                                 Corporate Governance</a></div></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"><div align="left"><a href="investor_relations_announce.asp" target="_parent" class="sub_buttons">- ');
document.write('                                                 Announcements</a></div></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"> ');
document.write('                       <div align="left"><a href="investor_relations_annual_report.asp" target="_parent" class="sub_buttons">-  ');
document.write('                         Annual / Interim Reports</a></div> ');
document.write('                     </td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"><div align="left"><a href="investor_relations_circulars.asp" target="_parent" class="sub_buttons">- ');
document.write('                                                 Circulars</a></div></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"><div align="left"><a href="investor_relations_proxy.asp" target="_parent" class="sub_buttons">- ');
document.write('                                                 Proxy Forms</a></div></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td valign="top"><div align="left"><a href="investor_relations_press.asp" target="_parent" class="sub_buttons">- ');
document.write('                                                 Press Releases</a></div></td> ');
document.write('                                         </tr> ');

document.write('                                       </table> ');
document.write('                       </div> ');
document.write('                                      ');
document.write('                           <span class="bottom_buttons_dots">::</span>&nbsp;<a href="newsletter_index.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'hide\')">Newsletter</a>&nbsp;<span class="bottom_buttons_dots">::</span>&nbsp;  ');
document.write('                            ');
document.write('               <div id="contactus" style="position:absolute; width:147; z-index:4; top: 154px; left: 746px; background-color: #999999; layer-background-color: #999999; border: 1px none #000000; visibility: hidden;">  ');
document.write('                 <table width="147" border="0" cellspacing="0" cellpadding="0"> ');
document.write('                   <tr> ');
document.write('                                           <td height="5"></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td><a href="contact_us_hk.html" target="_parent" class="sub_buttons">- ');
document.write('                                               Hong Kong</a></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td><a href="contact_us_prc.html" target="_parent" class="sub_buttons">- ');
document.write('                                               PRC</a></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                            ');
document.write('                     <td><a href="contact_us_os.html" target="_parent" class="sub_buttons">-  ');
document.write('                       Sing Tao Newspaper<br> ');
document.write('                       Overseas Offices</a> </td> ');
document.write('                                         </tr> ');
document.write('                                       </table> ');
document.write('                       </div> ');
document.write('                                      ');
document.write('                           <a href="contact_us_hk.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'show\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'show\')">Contact  ');
document.write('                           Us</a>&nbsp;<span class="bottom_buttons_dots">::</span>&nbsp;<a href="sitemap_index.html" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'hide\')">Site  ');
document.write('                           Map</a>&nbsp;<span class="bottom_buttons_dots">::</span>&nbsp;  ');
document.write('                            ');
document.write('               <div id="adv" style="position:absolute; width:100px; z-index:5; left: 881px; top: 154px; background-color: #999999; layer-background-color: #999999; border: 1px none #000000; color: #FFFFFF;; visibility: hidden">  ');
document.write('                 <table width="96" border="0" cellspacing="0" cellpadding="0"> ');
document.write('                                         <tr> ');
document.write('                                           <td height="5"></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                            ');
document.write('                     <td><a href="http://www.singtao.com/ratecard/html/pdf/singtao07.pdf" target="_blank" class="sub_buttons">-  ');
document.write('                       Sing Tao Daily</a></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td><a href="http://paper.hkheadline.com/html/callad.html" target="_blank" class="sub_buttons">- ');
document.write('                                               Headline Daily</a></td> ');
document.write('                                         </tr> ');
document.write('                                         <tr> ');
document.write('                                           <td><a href="to_advertise_ts.html" target="_parent" class="sub_buttons">- ');
document.write('                                               The Standard</a></td> ');
document.write('                                         </tr> ');
//document.write('                                         <tr> ');
//document.write('                                           <td><a href="http://paper.hkheadline.com/html/callad.html" target="_blank" class="sub_buttons">- ');
//document.write('                                               Express Post</a></td> ');
//document.write('                                         </tr> ');
document.write('                                       </table> ');
document.write('                       </div> ');
document.write('                                ');      
document.write('                            ');
document.write('               <div id="closer" style="position:absolute; left:11px; top:154px; width:823px; height:371px; z-index:1;; visibility: hidden"><a href="#"  onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'hide\')"><img src="../chinese/images/spacer.gif" width="1005" height="400" border="0"></a></div> ');
document.write('                                ');      
document.write('                            ');
document.write('               <a href="http://www.singtao.com/ratecard/html/pdf/singtao07.pdf" target="_blank" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'show\',\'closer\',\'\',\'show\')">To  ');
document.write('               Advertise</a>  ');

document.write('                           <span class="bottom_buttons_dots">::</span>&nbsp;<a href="javascript:jumpLang(\'/english/\',\'/chinese/\');" target="_parent" class="main_buttons" onMouseOver="MM_showHideLayers(\'corpinfo\',\'\',\'hide\',\'investrelate\',\'\',\'hide\',\'contactus\',\'\',\'hide\',\'adv\',\'\',\'hide\',\'closer\',\'\',\'hide\')">&#20013;&#25991;</a>');

document.write('</div> ');
document.write('                       </td> ');
document.write('                   </tr> ');
document.write('                 </table></td> ');
document.write('               </tr> ');
document.write(' </table> ');
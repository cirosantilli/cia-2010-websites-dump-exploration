<?xml version="1.0" encoding="iso-8859-1"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
    <title>ASC Freedom - Team Calendar</title>
    <script type="text/javascript" src="includes/js/prototype.js"></script>
    <script type="text/javascript" src="includes/menu/JSCookMenu.js"></script>
    <script type="text/javascript" src="includes/menu/themes/default/theme.js"></script>
    <script type="text/javascript" src="includes/js/util.js"></script>
    <script type="text/javascript" src="js_cacher.php?inc=js/popups.php/true"></script>
    <script type="text/javascript" src="js_cacher.php?inc=js/visible.php"></script>
    <script src="includes/js/weekHover.js" type="text/javascript"></script>
    <link rel="stylesheet" type="text/css" href="includes/menu/themes/default/theme.css" />
    <link rel="stylesheet" type="text/css" href="css_cacher.php?login=__public__&amp;css_cache=1" />
    <link rel="shortcut icon" href="favicon.ico" type="image/x-icon" />
    <script language="JavaScript" type="text/javascript">
<!-- <![CDATA[
      var myMenu =
[[null,'My Calendar','',null,null,['<img src="includes/menu/icons/home.png" alt="Home" />','Home','index.php','',''],
['<img src="includes/menu/icons/today.png" alt="Today" />','Today','day.php','',''],
['<img src="includes/menu/icons/week.png" alt="This Week" />','This Week','week.php','',''],
['<img src="includes/menu/icons/month.png" alt="This Month" />','This Month','month.php','',''],
['<img src="includes/menu/icons/year.png" alt="This Year" />','This Year','year.php','',''],
],
[null,'Views','',null,null,['<img src="includes/menu/icons/display.png" alt="Another Users Calendar" />','Another User&#39;s Calendar','select_user.php','',''],
],
[null,'Search','',null,null,[_cmNoClick,'<td class="ThemeMenuItemLeft"><img src="includes/menu/icons/spacer.gif" /></td><td colspan="2"><form action="search_handler.php" method="post"><input type="text" name="keywords" size="25" /><input type="submit" value="Search" /></form></td>']
],
[null,'Help','',null,null,['<img src="includes/menu/icons/help.png" alt="Help Contents" />','Help Contents','javascript:openHelp()','',''],
_cmSplit,
['<img src="includes/menu/icons/k5n.png" alt="About WebCalendar" />','About WebCalendar','javascript:openAbout()','',''],
],
[_cmNoAction, '<td>&nbsp;&nbsp;</td>'],['<img src="includes/menu/icons/printer.png" alt="" />','<blink></blink>','month.php?friendly=1','',''],
];
//]]> -->
    </script>

  </head>
  <body id="month" onload="cmDraw( 'myMenuID', myMenu, 'hbr', cmTheme, 'Theme' );">

      <table width="100%" class="ThemeMenubar" cellspacing="0" cellpadding="0" summary="">
        <tr>
          <td class="ThemeMenubackgr"><div id="myMenuID"></div></td>
          <td class="ThemeMenubackgr ThemeMenu" align="right">
            
            <form action="month.php" method="get" name="SelectMonth" id="monthmenu"> 
              <label for="monthselect"><a href="javascript:document.SelectMonth.submit()">Month</a>:&nbsp;</label>
              <select name="date" id="monthselect" onchange="document.SelectMonth.submit()">
                  <option value="20101201">Dec 2010</option>
                  <option value="20110101">Jan 2011</option>
                  <option value="20110201">Feb 2011</option>
                  <option value="20110301">Mar 2011</option>
                  <option value="20110401">Apr 2011</option>
                  <option value="20110501">May 2011</option>
                  <option value="20110601" selected="selected">Jun 2011</option>
                  <option value="20110701">Jul 2011</option>
                  <option value="20110801">Aug 2011</option>
                  <option value="20110901">Sep 2011</option>
                  <option value="20111001">Oct 2011</option>
                  <option value="20111101">Nov 2011</option>
                  <option value="20111201">Dec 2011</option>
                  <option value="20120101">Jan 2012</option>
                  <option value="20120201">Feb 2012</option>
                  <option value="20120301">Mar 2012</option>
                  <option value="20120401">Apr 2012</option>
                  <option value="20120501">May 2012</option>
                  <option value="20120601">Jun 2012</option>
                  <option value="20120701">Jul 2012</option>
                  <option value="20120801">Aug 2012</option>
                  <option value="20120901">Sep 2012</option>
                  <option value="20121001">Oct 2012</option>
                  <option value="20121101">Nov 2012</option>
                  <option value="20121201">Dec 2012</option>
              </select>
            </form>
          </td>
          <td class="ThemeMenubackgr ThemeMenu">
            <form action="week.php" method="get" name="SelectWeek" id="weekmenu">
              <label for="weekselect"><a href="javascript:document.SelectWeek.submit()">Week</a>:&nbsp;</label>
              <select name="date" id="weekselect" onchange="document.SelectWeek.submit()">
                <option value="20110515">May 15 - May 21</option>
                <option value="20110522">May 22 - May 28</option>
                <option value="20110529">May 29 - Jun 4</option>
                <option value="20110605">Jun 5 - Jun 11</option>
                <option value="20110612">Jun 12 - Jun 18</option>
                <option value="20110619" selected="selected">Jun 19 - Jun 25</option>
                <option value="20110626">Jun 26 - Jul 2</option>
                <option value="20110703">Jul 3 - Jul 9</option>
                <option value="20110710">Jul 10 - Jul 16</option>
                <option value="20110717">Jul 17 - Jul 23</option>
                <option value="20110724">Jul 24 - Jul 30</option>
                <option value="20110731">Jul 31 - Aug 6</option>
                <option value="20110807">Aug 7 - Aug 13</option>
                <option value="20110814">Aug 14 - Aug 20</option>
                <option value="20110821">Aug 21 - Aug 27</option>
                </select>
            </form>
          </td>
          <td class="ThemeMenubackgr ThemeMenu" align="right">
            <form action="year.php" method="get" name="SelectYear" id="yearmenu">
              <label for="yearselect"><a href="javascript:document.SelectYear.submit()">Year</a>:&nbsp;</label>
              <select name="year" id="yearselect" onchange="document.SelectYear.submit()">
                <option value="2009">2009</option>
                <option value="2010">2010</option>
                <option value="2011" selected="selected">2011</option>
                <option value="2012">2012</option>
                <option value="2013">2013</option>
                <option value="2014">2014</option>
                <option value="2015">2015</option>
                <option value="2016">2016</option>
              </select>
            </form>
          </td>
          <td class="ThemeMenubackgr ThemeMenu" align="right"><a class="menuhref" title="Login" href="login.php">Login</a>&nbsp;</td>
        </tr>
      </table>    <table border="0" width="100%" cellpadding="1">
      <tr>
        <td id="printarea" valign="top" width="100%" rowspan="2">
          
    <table class="minical" id="prevmonth">
      <caption><a href="month.php?year=2011&amp;month=05">May 2011</a></caption>
      <thead>
        <tr>
          <th class="empty">&nbsp;</th>
          <th class="weekend">Sun</th>
          <th>Mon</th>
          <th>Tue</th>
          <th>Wed</th>
          <th>Thu</th>
          <th>Fri</th>
          <th class="weekend">Sat</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;18" href="week.php?date=20110503">(18)</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110501">1</a></td>
          <td class=" hasevents"><a href="day.php?date=20110502">2</a></td>
          <td class=" hasevents"><a href="day.php?date=20110503">3</a></td>
          <td><a href="day.php?date=20110504">4</a></td>
          <td class=" hasevents"><a href="day.php?date=20110505">5</a></td>
          <td><a href="day.php?date=20110506">6</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110507">7</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;19" href="week.php?date=20110510">(19)</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110508">8</a></td>
          <td class=" hasevents"><a href="day.php?date=20110509">9</a></td>
          <td><a href="day.php?date=20110510">10</a></td>
          <td><a href="day.php?date=20110511">11</a></td>
          <td class=" hasevents"><a href="day.php?date=20110512">12</a></td>
          <td><a href="day.php?date=20110513">13</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110514">14</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;20" href="week.php?date=20110517">(20)</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110515">15</a></td>
          <td class=" hasevents"><a href="day.php?date=20110516">16</a></td>
          <td class=" hasevents"><a href="day.php?date=20110517">17</a></td>
          <td class=" hasevents"><a href="day.php?date=20110518">18</a></td>
          <td class=" hasevents"><a href="day.php?date=20110519">19</a></td>
          <td><a href="day.php?date=20110520">20</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110521">21</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;21" href="week.php?date=20110524">(21)</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110522">22</a></td>
          <td><a href="day.php?date=20110523">23</a></td>
          <td class=" hasevents"><a href="day.php?date=20110524">24</a></td>
          <td><a href="day.php?date=20110525">25</a></td>
          <td class=" hasevents"><a href="day.php?date=20110526">26</a></td>
          <td><a href="day.php?date=20110527">27</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110528">28</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;22" href="week.php?date=20110531">(22)</a></td>
          <td class="weekend hasevents"><a href="day.php?date=20110529">29</a></td>
          <td class=" hasevents"><a href="day.php?date=20110530">30</a></td>
          <td><a href="day.php?date=20110531">31</a></td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
        </tr>
      </tbody>
    </table>
    <table class="minical" id="nextmonth">
      <caption><a href="month.php?year=2011&amp;month=07">July 2011</a></caption>
      <thead>
        <tr>
          <th class="empty">&nbsp;</th>
          <th class="weekend">Sun</th>
          <th>Mon</th>
          <th>Tue</th>
          <th>Wed</th>
          <th>Thu</th>
          <th>Fri</th>
          <th class="weekend">Sat</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;26" href="week.php?date=20110628">(26)</a></td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td><a href="day.php?date=20110701">1</a></td>
          <td class="weekend"><a href="day.php?date=20110702">2</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;27" href="week.php?date=20110705">(27)</a></td>
          <td class="weekend"><a href="day.php?date=20110703">3</a></td>
          <td><a href="day.php?date=20110704">4</a></td>
          <td><a href="day.php?date=20110705">5</a></td>
          <td><a href="day.php?date=20110706">6</a></td>
          <td><a href="day.php?date=20110707">7</a></td>
          <td><a href="day.php?date=20110708">8</a></td>
          <td class="weekend"><a href="day.php?date=20110709">9</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;28" href="week.php?date=20110712">(28)</a></td>
          <td class="weekend"><a href="day.php?date=20110710">10</a></td>
          <td><a href="day.php?date=20110711">11</a></td>
          <td><a href="day.php?date=20110712">12</a></td>
          <td><a href="day.php?date=20110713">13</a></td>
          <td><a href="day.php?date=20110714">14</a></td>
          <td><a href="day.php?date=20110715">15</a></td>
          <td class="weekend"><a href="day.php?date=20110716">16</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;29" href="week.php?date=20110719">(29)</a></td>
          <td class="weekend"><a href="day.php?date=20110717">17</a></td>
          <td><a href="day.php?date=20110718">18</a></td>
          <td><a href="day.php?date=20110719">19</a></td>
          <td><a href="day.php?date=20110720">20</a></td>
          <td><a href="day.php?date=20110721">21</a></td>
          <td><a href="day.php?date=20110722">22</a></td>
          <td class="weekend"><a href="day.php?date=20110723">23</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;30" href="week.php?date=20110726">(30)</a></td>
          <td class="weekend"><a href="day.php?date=20110724">24</a></td>
          <td><a href="day.php?date=20110725">25</a></td>
          <td><a href="day.php?date=20110726">26</a></td>
          <td><a href="day.php?date=20110727">27</a></td>
          <td><a href="day.php?date=20110728">28</a></td>
          <td><a href="day.php?date=20110729">29</a></td>
          <td class="weekend"><a href="day.php?date=20110730">30</a></td>
        </tr>
        <tr>
          <td><a class="weeknumber" title="Week&nbsp;31" href="week.php?date=20110802">(31)</a></td>
          <td class="weekend"><a href="day.php?date=20110731">31</a></td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
          <td class="empty">&nbsp;</td>
        </tr>
      </tbody>
    </table>
          
      <div class="topnav">
        <div class="title">
          <span class="date">June 2011</span>
          <span class="user"><br />Public Access</span><br /><br />
    <form action="month.php" method="get" name="SelectCategory" class="categories">
      <input type="hidden" name="date" value="20110625" />Category:
      <select name="cat_id" onchange="document.SelectCategory.submit()">
        <option value="0" selected="selected">All</option>
        <option value="-1">None</option>
        <option value="5">Games</option>
        <option value="4">Practice</option>
        <option value="3">Scrimmage</option>
      </select>
    </form>
    <span id="cat">Category: All</span>
        </div>
      </div><br />
          
    <table class="main" cellspacing="0" cellpadding="0" id="month_main">
      <tr>
        <th class="empty"></th>
        <th class="weekend">Sun</th>
        <th>Mon</th>
        <th>Tue</th>
        <th>Wed</th>
        <th>Thu</th>
        <th>Fri</th>
        <th class="weekend">Sat</th>
      </tr>
      <tr>
        <td class="weekcell"><a title="Week 22" href="week.php?date=20110530">W<br />K<br />2<br />2<br /></a></td>
        <td class="weekend">&nbsp;</td>
        <td>&nbsp;</td>
        <td>&nbsp;</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110601">01</a><br />
</td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110602">02</a><br />

      <a  title="View this event"  class="entry" id="pop79-0" href="view_entry.php?id=79&amp;date=20110602"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />7:30pm&raquo;&nbsp;ASC Freedom v. Loudoun 97G Red</a><br /></td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110603">03</a><br />
</td>
        <td class="weekend hasevents">
        <a class="dayofmonth" href="day.php?date=20110604">04</a><br />

      <a  title="View this event"  class="entry" id="pop54-1" href="view_entry.php?id=54&amp;date=20110604"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />12:00pm&raquo;&nbsp;TSC Red Storm v. ASC Freedom</a><br />
      <a  title="View this event"  class="entry" id="pop69-2" href="view_entry.php?id=69&amp;date=20110604"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />5:00pm&raquo;&nbsp;ASC Freedom v. FSC Extreme</a><br /></td>
      </tr>
      <tr>
        <td class="weekcell"><a title="Week 23" href="week.php?date=20110606">W<br />K<br />2<br />3<br /></a></td>
        <td class="weekend hasevents">
        <a class="dayofmonth" href="day.php?date=20110605">05</a><br />

      <a  title="View this event"  class="entry" id="pop60-3" href="view_entry.php?id=60&amp;date=20110605"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />8:30am&raquo;&nbsp;ASC Freedom v. MSC Coyotes Green</a><br /></td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110606">06</a><br />
</td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110607">07</a><br />

      <a  title="View this event"  class="entry" id="pop80-4" href="view_entry.php?id=80&amp;date=20110607"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />6:30pm - 8:00pm&raquo;&nbsp;Try-outs</a><br /></td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110608">08</a><br />

      <a  title="View this event"  class="entry" id="pop81-5" href="view_entry.php?id=81&amp;date=20110608"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />6:30pm - 8:00pm&raquo;&nbsp;Try-outs</a><br /></td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110609">09</a><br />
</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110610">10</a><br />
</td>
        <td class="weekend">
        <a class="dayofmonth" href="day.php?date=20110611">11</a><br />
</td>
      </tr>
      <tr>
        <td class="weekcell"><a title="Week 24" href="week.php?date=20110613">W<br />K<br />2<br />4<br /></a></td>
        <td class="weekend">
        <a class="dayofmonth" href="day.php?date=20110612">12</a><br />
</td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110613">13</a><br />

      <a  title="View this event"  class="entry" id="pop83-6" href="view_entry.php?id=83&amp;date=20110613"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />6:00pm - 7:30pm&raquo;&nbsp;Practice and scheduled try-outs</a><br /></td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110614">14</a><br />

      <a  title="View this event"  class="entry" id="pop84-7" href="view_entry.php?id=84&amp;date=20110614"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />6:00pm - 7:30pm&raquo;&nbsp;Practice and scheduled try-outs</a><br /></td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110615">15</a><br />
</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110616">16</a><br />
</td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110617">17</a><br />

      <a  title="View this event"  class="entry" id="pop86-8" href="view_entry.php?id=86&amp;date=20110617"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />5:00pm - 8:00pm&raquo;&nbsp;Practice and scheduled try-outs</a><br /></td>
        <td class="weekend">
        <a class="dayofmonth" href="day.php?date=20110618">18</a><br />
</td>
      </tr>
      <tr>
        <td class="weekcell"><a title="Week 25" href="week.php?date=20110620">W<br />K<br />2<br />5<br /></a></td>
        <td class="weekend">
        <a class="dayofmonth" href="day.php?date=20110619">19</a><br />
</td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110620">20</a><br />

      <a  title="View this event"  class="entry" id="pop87-9" href="view_entry.php?id=87&amp;date=20110620"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />9:00am - 3:00pm&raquo;&nbsp;Practice</a><br /></td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110621">21</a><br />

      <a  title="View this event"  class="entry" id="pop88-10" href="view_entry.php?id=88&amp;date=20110621"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />8:00am - 12:00pm&raquo;&nbsp;Practice</a><br /></td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110622">22</a><br />

      <a  title="View this event"  class="entry" id="pop89-11" href="view_entry.php?id=89&amp;date=20110622"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />8:00am - 12:00pm&raquo;&nbsp;Practice</a><br /></td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110623">23</a><br />

      <a  title="View this event"  class="entry" id="pop90-12" href="view_entry.php?id=90&amp;date=20110623"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />8:00am - 12:00pm&raquo;&nbsp;Practice</a><br /></td>
        <td class=" hasevents">
        <a class="dayofmonth" href="day.php?date=20110624">24</a><br />

      <a  title="View this event"  class="entry" id="pop91-13" href="view_entry.php?id=91&amp;date=20110624"><img src="images/event.gif" class="bullet" alt="View this event" width="5" height="7" />8:00am - 12:00pm&raquo;&nbsp;Practice</a><br /></td>
        <td class="today">
        <a class="dayofmonth" href="day.php?date=20110625">25</a><br />
</td>
      </tr>
      <tr>
        <td class="weekcell"><a title="Week 26" href="week.php?date=20110627">W<br />K<br />2<br />6<br /></a></td>
        <td class="weekend">
        <a class="dayofmonth" href="day.php?date=20110626">26</a><br />
</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110627">27</a><br />
</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110628">28</a><br />
</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110629">29</a><br />
</td>
        <td>
        <a class="dayofmonth" href="day.php?date=20110630">30</a><br />
</td>
        <td>&nbsp;</td>
        <td class="weekend">&nbsp;</td>
      </tr>
    </table>
        </td>
        <td valign="top" align="center">
          <div id="minitask"></div>
        </td>
      </tr>
    </table>
    <dl id="eventinfo-pop79-0" class="popup">
<dt>Time:</dt>
<dd>7:30pm</dd>
<dt>Location:</dt>
<dd> Herndon High School</dd>
<dt>Description:</dt>
<dd>WAGS game<br />
<br />
Jersey:  Black<br />
Socks:  Black</dd>
</dl>
<dl id="eventinfo-pop54-1" class="popup">
<dt>Time:</dt>
<dd>12:00pm</dd>
<dt>Location:</dt>
<dd> Alpha Ridge Park #5</dd>
<dt>Description:</dt>
<dd>WAGS game<br />
<br />
Jersey:  White<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop69-2" class="popup">
<dt>Time:</dt>
<dd>5:00pm</dd>
<dt>Location:</dt>
<dd> Bles Park #1</dd>
<dt>Description:</dt>
<dd>WAGS game<br />
<br />
Jersey:  White<br />
Socks:  Black</dd>
</dl>
<dl id="eventinfo-pop60-3" class="popup">
<dt>Time:</dt>
<dd>8:30am</dd>
<dt>Location:</dt>
<dd> Bles Park #3</dd>
<dt>Description:</dt>
<dd>WAGS game<br />
<br />
Jersey:  Yellow<br />
Socks:  Yellow</dd>
</dl>
<dl id="eventinfo-pop80-4" class="popup">
<dt>Time:</dt>
<dd>6:30pm - 8:00pm</dd>
<dt>Location:</dt>
<dd> Paul Hencken 6B (Potomac Lakes Sportsplex) - 20280 Cascades Parkway, Sterling, VA </dd>
<dt>Description:</dt>
<dd>Try-outs for 2011-2012 U14 year <br />
<br />
Tee-shirt:  Turquoise<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop81-5" class="popup">
<dt>Time:</dt>
<dd>6:30pm - 8:00pm</dd>
<dt>Location:</dt>
<dd> Paul Hencken 6B (Potomac Lakes Sportsplex) - 20280 Cascades Parkway, Sterling, VA </dd>
<dt>Description:</dt>
<dd>Try-outs for 2011-2012 U14 year<br />
<br />
Tee-shirt:  Light blue<br />
Shorts:  Black<br />
Socks: White</dd>
</dl>
<dl id="eventinfo-pop83-6" class="popup">
<dt>Time:</dt>
<dd>6:00pm - 7:30pm</dd>
<dt>Location:</dt>
<dd> Herndon High School Stadium Field</dd>
<dt>Description:</dt>
<dd>Practice and scheduled try-outs<br />
<br />
Tee-shirt:  Light blue<br />
Shorts:  Black<br />
Socks:  White<br />
<br />
</dd>
</dl>
<dl id="eventinfo-pop84-7" class="popup">
<dt>Time:</dt>
<dd>6:00pm - 7:30pm</dd>
<dt>Location:</dt>
<dd> Herndon High School Stadium Field</dd>
<dt>Description:</dt>
<dd>Practice and scheduled try-outs<br />
<br />
Tee-shirt:  Turquoise<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop86-8" class="popup">
<dt>Time:</dt>
<dd>5:00pm - 8:00pm</dd>
<dt>Location:</dt>
<dd> Herndon High School Stadium Field</dd>
<dt>Description:</dt>
<dd>Practice and scheduled try-outs<br />
<br />
Tee-shirt:  Yellow<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop87-9" class="popup">
<dt>Time:</dt>
<dd>9:00am - 3:00pm</dd>
<dt>Description:</dt>
<dd>Practice<br />
<br />
Tee-shirt:  Turquoise<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop88-10" class="popup">
<dt>Time:</dt>
<dd>8:00am - 12:00pm</dd>
<dt>Description:</dt>
<dd>Practice<br />
<br />
Tee-shirt:  Light blue<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop89-11" class="popup">
<dt>Time:</dt>
<dd>8:00am - 12:00pm</dd>
<dt>Description:</dt>
<dd>Practice<br />
<br />
Tee-shirt:  White<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>
<dl id="eventinfo-pop90-12" class="popup">
<dt>Time:</dt>
<dd>8:00am - 12:00pm</dd>
<dt>Description:</dt>
<dd>Practice<br />
<br />
Tee-shirt:  Yellow<br />
Shorts:  Black<br />
Socks:  White<br />
</dd>
</dl>
<dl id="eventinfo-pop91-13" class="popup">
<dt>Time:</dt>
<dd>8:00am - 12:00pm</dd>
<dt>Description:</dt>
<dd>Practice<br />
<br />
Tee-shirt:  Purple<br />
Shorts:  Black<br />
Socks:  White</dd>
</dl>

    
    
    <!-- WebCalendar v1.2.3 (14 Aug 2010)     http://www.k5n.us/webcalendar.php -->

  </body>
</html>

// JavaScript Document  
$(document).ready(function() {
    TickTime();
    $('#nav>li').hoverize({'selectedClass':'current'});

    $('input').customInput();

    // Search element focus events
    $('.search-field').focus(function(e){
       var $this = $(this);
       $this.addClass('focused');
       if(this.value == ' Search...') {this.value = '';}
    });
    $('.search-field').blur(function(e){
       var $this = $(this);
       $this.removeClass('focused');
       if (this.value == '') {this.value = ' Search...';}
   });   
});
//Track link clicks
function Track(tag){
    track = (tag + " : " + s.pageName);
    s.tl(this,'o',track);
}
var time = new Array();
var months = new Array('Jan','Feb','March ','April','May','June','July','Aug','Sep','Oct','Nov','Dec');
var days = new Array('Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'); 
time['ampm'] = "AM";
function TodaysDateTime(){
    var now = new Date(); 
    var year= now.getYear();
    var h=now.getHours();
    
    time['24hour']= h;
    if (year < 1000) {year+=1900;}    
    if (h > 11){time['ampm']= "PM"; h -= 12;}
    if (h == 0){h = 12;}
    time['h'] = h;
    time['day']=days[now.getDay()];
    time['mon']=months[now.getMonth()];
    time['date']=now.getDate();
    time['min']=checkTime(now.getMinutes())
    time['sec']=checkTime(now.getSeconds());
    time['ord'] = (now.getDate() % 10 == 1 && now.getDate() != 11 ? 'st' : (now.getDate() % 10 == 2 && now.getDate() != 12 ? 'nd' : (now.getDate() % 10 == 3 && now.getDate() != 13 ? 'rd' : 'th')));
    return time;
}
function checkTime(i){ if (i<10) {i="0" + i} return i;}

function TickTime(){
    time = TodaysDateTime();
    var clock = (time['h'] + ":"+time['min'] +":"+time['sec'] +" "+time['ampm']);
    $('#time').html(clock);
    var date = time['mon'] + ' ' + time['date'];
    $('#date').html(date);
    timer=setTimeout("TickTime()",1000);
}
//Redirect for Dropdown
function go(select) {
    if (select) {
        var index = select.selectedIndex;
        var value = select.options[index].value;
        if (value) {
            window.location = value;
        }
    }
}
//Get URL paramaters
function param( name ){
  name = name.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
  var regexS = "[\\?&]"+name+"=([^&#]*)";
  var regex = new RegExp( regexS );
  var results = regex.exec( window.location.href );
  if( results == null )
    {return "";}else {return results[1];}
}
//Make word Uppercase
function upper(word){return word.substr(0,1).toUpperCase() + word.substr(1);}

//Weather Maps
function WXMaps() {     
 $(".weather_grid img").click(function() {
            var url = $(this).attr("src").replace("sm_", "lg_");
            var wrap = $("#image_wrap").fadeTo("medium", 0.25);
             var img = new Image();
             img.onload = function() {
                wrap.fadeTo("fast", 1);
                wrap.find("img").attr("src", url);
            };
        img.src = url;
        s.pageName = $(this).attr("title");
        var s_code = s.t(); if (s_code) document.write(s_code);
        window.scroll(0,100);
});         
}

//
function FormatDate(Input)
{
    var converteddate=new Date(Input)
    var dayarray=new Array("Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday");
    var montharray=new Array("January","February","March","April","May","June","July","August","September","October","November","December");
                
    document.write(dayarray[converteddate.getDay()]+", "+montharray[converteddate.getMonth()]+" "+converteddate.getDate()+", "+converteddate.getFullYear());
} 

//Doppler Loop
var host = 'http://static.baynews9.com/'
var loc= "7county" 
var cnt =0;
var loop = 0;
var sation  =""
function Doppler(s,l) {   
loc = l  
//storm_tracker()
l= param("animate");
station = s;
l = param("animate");
if(l){loc = l.toLowerCase()} 
DopplerLoop()
}     
function storm_tracker(){
$.getJSON("/images/k9/storm_tracker.json", function(data){
        if (data.length > 0){
         $('#Active').append("<h1>Storm Tracker</h1>");
            $.each(data, function(i,item){
            $('#'+upper(item.replace(/\s/g,""))).hide();
            $('#Active').append(k9_list,{
                loc: upper(item),
                l: item.replace(/\s/g,"").toLowerCase().replace("eastcoast","orlando"),
                i: host + "/images/k9/" + item.replace(/\s/g,"").toLowerCase().replace("eastcoast","orlando")
                });    
        });
        }
    });    
}
function DopplerLoop(){ 
    //$("#Radar").fadeTo("medium", 0.25);
    loop=0;
    $("#DL").text('');
    $("#Radar img").attr("src", host+"/images/radar/"+loc+"_ss0.jpg");
    $.getJSON("/images/k9/"+station+".json", function(data){
        $.each(data, function(i,item){ 
        $('<img/>').attr("src", host+ "/images/radar/"+loc+"/"+item+".jpg").attr("height","42").attr("width","75").appendTo("#DL");
      });
        //$("#Radar").fadeTo("fast", 1);
      setTimeout("animate(loc);",2000);
    });        
}
function animate(){
    $("#DL img:eq("+cnt+")").fadeTo(50,.5)
    cnt = ( cnt < 10 ) ? ( cnt  + 1 ) : 0
    try{
        img_loop = $("#DL img").get(cnt);        
        $("#Radar img").attr("src", img_loop.src).attr("height",375).attr("width",674);
    } catch(err){ }
    if(cnt  == 10){
        loop ++
        if (loop == 15) {
            s.pageName = "Radar Refresh "+escape(loc)
            var s_code=s.t();if(s_code)document.write(s_code);
            DopplerLoop();
        }else{
        setTimeout("animate()",2000);
        setTimeout('$("#DL img").fadeTo(50,1)',1000);
        }
    } else {
        timer=setTimeout("animate()",500)
    }
 }
if (jQuery) (function($) {
    jQuery.cookie = function(name, value, options) {
        if (typeof value != 'undefined') { // name and value given, set cookie
            options = options || {};
            if (value === null) {
                value = '';
                options.expires = -1;
            }
            var expires = '';
            if (options.expires && (typeof options.expires == 'number' || options.expires.toUTCString)) {
                var date;
                if (typeof options.expires == 'number') {
                    date = new Date();
                    date.setTime(date.getTime() + (options.expires * 24 * 60 * 60 * 1000));
                } else {
                    date = options.expires;
                }
                expires = '; expires=' + date.toUTCString(); // use expires attribute, max-age is not supported by IE
            }
            // CAUTION: Needed to parenthesize options.path and options.domain
            // in the following expressions, otherwise they evaluate to undefined
            // in the packed version for some reason...
            var path = options.path ? '; path=' + (options.path) : '';
            var domain = options.domain ? '; domain=' + (options.domain) : '';
            var secure = options.secure ? '; secure' : '';
            document.cookie = [name, '=', encodeURIComponent(value), expires, path, domain, secure].join('');
        } else { // only name given, get cookie
            var cookieValue = null;
            if (document.cookie && document.cookie != '') {
                var cookies = document.cookie.split(';');
                for (var i = 0; i < cookies.length; i++) {
                    var cookie = jQuery.trim(cookies[i]);
                    // Does this cookie string begin with the name we want?
                    if (cookie.substring(0, name.length + 1) == (name + '=')) {
                        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                        break;
                    }
                }
            }
            return cookieValue;
        }
    }; 
    /**************************************************
    * Submits poll
    */
    jQuery.submitPoll = function(id) {
        // Define webservice location

        // the variable "ipoll_ws" sets the location of the webservice
        // defined on the delivery server @ newsmain/modules/ipoll/ipoll.xsl 
        // AND newsmain/modules/ipoll/ipoll-list.xsl
        // AND newsmain/modules/ipoll/ipoll.xml


        var ws = ipoll_ws + 'saveanswer.ashx';
        var qID = id;
        var cID = $('#poll-' + id + ' .checked').attr('for');
        cID = cID.substring(cID.indexOf('-') + 1);
        var sID = $('#siteID').html();
        var uIP = 0;
        // Update link with poll data
        var params = "?QuestionID=" + qID;
        params += "&ChoiceID=" + cID;
        params += "&SiteID=" + sID;
        params += "&IPAddress=" + uIP;
        params += "&callback=?";
        var wsPoll = ws + params;
        $.getJSON(wsPoll, function(data) {
            if (data.Answers) {
                // update answer values
                var total = 0;
                for (var i = 0; i < data.Answers.length;  i++) {
                    total += parseInt(data.Answers[i].Count)
                }
                $('#answers-' + qID + ' .poll-answer').each(function(index) {
                    $this = $(this);
                    var a = data.Answers[index].Description;
                    var n = Math.round(parseInt(data.Answers[index].Count) / total * 100);
                    $this.find('span').html(a + ' (' + n + '%)');
                    $this.find('.graph div').css('width', n + '%');
                });

                // commit vote
                $.cookie('poll-' + id, '1', { expires: 90, path: '/' })
                $('#poll-' + id).remove();
                $('#answers-' + id).show();
            }
        });
    };
    /**************************************************
    * Tests if poll has previously been answered
    */
    jQuery.onceOnlyPoll = function(id) {
        var taken = $.cookie('poll-' + id);
        if (taken){
            $('#poll-' + id).remove();
            $('#answers-' + id).show();
        }
    };


    jQuery.galleryTest = function() {
        $('.gallery_article').addClass('gallery'); // adds new class name to maintain degradability
        $('ul.gallery').galleria({
            history   : true, // activates the history object for bookmarking, back-button etc.
            clickNext : false, // helper for making the image clickable
            insert    : '#gallery_main_image', // the containing selector for our main image
            onImage   : function(image,caption,thumb) {  // let's add some image effects for demonstration purpose
                // fetch the thumbnail container
                var _li = thumb.parents('li');
                // fade out inactive thumbnail
                _li.siblings().children('img.selected').fadeTo(500,0.6);
                // fade in active thumbnail
                thumb.fadeTo('fast',1).addClass('selected')
            },   onThumb : function(thumb) { // thumbnail effects goes here
                // fetch the thumbnail container
                var _li = thumb.parents('li');
                // if thumbnail is active, fade all the way.
                var _fadeTo = _li.is('.active') ? '1' : '0.6';
                // fade in the thumbnail when finnished loading
                thumb.css({display:'none',opacity:_fadeTo}).fadeIn(1500);
                // hover effects
                thumb.hover(
                    function() { thumb.fadeTo('fast',1); },
                    function() { _li.not('.active').children('img').fadeTo('fast',0.6); } // don't fade out if the parent is active
                )
            }
        });
    };

    jQuery.getComments = function(articleID) {
        // handle submit
        $('#ButtonSubmit').click(function(e) {
            e.preventDefault();
            $.postComment(articleID);
        });
        $.ajax({
            url: 'http://'+ document.domain +'/ajax-comments.html',
            data: {'article_id':articleID},
            success: function(content) {
                if (content.indexOf('comment-head') < 0) content += ('<div class="comment no-comments"><div class="comment-head"><h5>No one has commented on this story.</h5></div></div>');
                $('#comments').html(content)
            },
            type: 'GET'
        });
    };
    jQuery.postComment = function(articleID) {
        // get form values
        var name = $('#Name').val();
        var email = $('#Email').val();
        var sub = $('#Subject').val();
        var message = $('#Message').val();
    
        // prepare comment html
        var comment = '<div class="comment">';
        comment += '<div class="comment-head">';
        comment += '<h5></h5>';
        comment += '<div class="clear"></div>';
        comment += '</div>';
        comment += '<div class="comment-body">';
        comment += '<em class="name">&nbsp;wrote:</em>';
        comment += '</div>';
        comment += '</div>';
        comment = $(comment);
        comment.find('h5').html(sub)
        comment.find('em.name').prepend(name)
        comment.find('.comment-body').append(message)
        // comments_ws stores the location of the webservice and is defined on the delivery server.
        // Please see #project#/content/ajax-comments.html (one in bn9 project, and one in cfn13 project)
        data = { 'ArticleID': articleID, 'Name': name, 'Email': email, 'Subject': sub, 'Message': message};
        var url = comments_ws + 'AddComment.ashx?' + $.param(data) + '&callback=?';
        $.getJSON(url, function(j) {
                var response = j.Response[0].message;
                if (response == 'success') {
                    // display comment
                    $('#comments').prepend(comment);
                    $('#comments .no-comments').remove();
                    $('#Subject').val('');
                    $('#Message').val('');
                    $('#commenterror').html('');
                } else {
                    // form validation
                    response = response.replace(/\|/g, '<br/>')
                    $('#commenterror').html('<p>' + response + '</p>');
                }
            
        });
    };
    jQuery.reportComment = function(commentID) {
        var comment = $('#com-' + commentID);
        var reported = $.cookie('com-' + commentID);
        if (reported) {
            comment.find('.report-comment').html('Previously Reported');
            return;
        }
        
        data = { 'ID': commentID, 'ArticleURL' : document.location.href }
      $.getJSON(comments_ws + 'ReportPost.ashx?' + $.param(data)+ '&callback=?', function(j) {
            var response = j.Response[0].message;
            if (response == 'success') {
                // mark comment reported
                comment.find('.report-comment').html('Post Reported');
                $.cookie('com-' + commentID, '1', { expires: 10, path: '/' });
            }
        });   
        
    };


    jQuery.extend(jQuery.fn, {
        /**************************************************
        * Hoverize
        */
        hoverize: function(o) {
            // Defaults
            if (!o) var o = {};
            if (o.selectedClass == undefined) o.selectedClass = 'selected';
            if (o.hoverClass == undefined) o.hoverClass = 'hover';
            this.each(function() {
                var $this = $(this);
                $this.hover(function() {
                    if (!$this.hasClass(o.selectedClass)) {
                        $this.addClass(o.hoverClass);
                    }
                }, function() {
                    if (!$this.hasClass(o.selectedClass)) {
                        $this.removeClass(o.hoverClass);
                    }
                }
            );
            });
        }
    });

})(jQuery);
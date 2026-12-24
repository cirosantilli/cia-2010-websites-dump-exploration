var timeStr, dateStr;
var daysOfWeek= ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var monthsOfYear = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function clock() {
        now= new Date();

        // time 
        hours= now.getHours();
        minutes= now.getMinutes();
        seconds= now.getSeconds();
        ampm = 'AM';
        if(hours >  12){
        	hours = hours - 12;
        	ampm = 'PM';
        }
        
        timeStr= '' + hours;
        timeStr+= ((minutes < 10) ? ':0' : ':') + minutes;
        timeStr+= ((seconds < 10) ? ':0' : ':') + seconds        
        
        
        document.dateTime.jstime.value = timeStr + ' ' + ampm;

		

        // date
        day= now.getDay();
        dayofweek = daysOfWeek[day];
        date= now.getDate();
        month= now.getMonth();
        monthofyear = monthsOfYear[month];
        year= now.getFullYear();
        dateStr= '' + dayofweek + ', ' + monthofyear + ' ' + date + ', ' + year;  
        document.dateTime.jsdate.value = dateStr;


        Timer= setTimeout("clock()",1000);
}
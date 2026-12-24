
       var days=new Array()
days[0]="sunday";
days[1]="monday";
days[2]="tuesday";
days[3]="wednesday";
days[4]="thursday";
days[5]="friday";
days[6]="saturday";

var time=new Date()
var x=time
var sysday=days[x.getDay()];
	   
	   
	   
	   
	    var mydate=new Date()
        var year=mydate.getYear()
        if (year<2000)
                year=1900+year
        var day=mydate.getDay()
        var month=mydate.getMonth()
        var daym=mydate.getDate()
        if (daym<10)
                daym=""+daym
       var dayarray=new Array("SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY")
        var montharray=new Array("January","February","March","April","May","June","July","August","September","October","November","December")
            document.write("<p class='top'>"+dayarray[day]+", "+montharray[month]+" "+daym+", "+year+"</p>")

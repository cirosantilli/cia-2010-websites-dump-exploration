$("#btnSearch2").click(function() {
    //    var rel = $(this).attr("rel");
    var key = $("#txtkey").val().replace(/^\s+|\s+$/g, "");
    var rel = 'View/RentHouse.aspx';
    var type = $("#DropType2").val();
    if (type == 2)
        rel = 'View/RentHome.aspx';
    var area = $("#DropArea").val();
    var jg = $("#Dropjg").val();
    var strValue = "";
    if (area != 0)
        strValue += "&a=" + area;
    if (jg != 0)
        strValue += "&p=" + jg;
    var url = rel + "?key=" + encodeURI(key) + strValue;
    window.location.href = url;
});

$("#btnSearch3").click(function() {
    var key = $("#txtkey2").val().replace(/^\s+|\s+$/g, "");
    var rel = 'View/Guest.aspx';
    var type = $("#DropType3").val();
    if (type == 4)
        rel = 'View/GuestHome.aspx';
    var area = $("#DropArea2").val();
    var jg = $("#Dropjg2").val();
    var strValue = "";
    if (area != 0)
        strValue += "&a=" + area;
    if (jg != 0)
        strValue += "&p=" + jg;
    var url = rel + "?key=" + encodeURI(key) + strValue;
    window.location.href = url;
});


$(function() {
    $(".a_on").removeClass("a_on");
    $("#hsg0").toggleClass("a_on");
});
 
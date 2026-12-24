$(document).ready(function(){
    var clicked = false;
    $(".choose_agenda_date").click(function(){ 
        ajax_agenda_data($(this).attr("rel"));
    })
    if(clicked == false){
        ajax_agenda_data('2011-03-28');
    }
})

function ajax_agenda_data(choose_date){
    $.ajax({
        type: "POST",
        url: "/conference/ajax/agenda_data.php",
        data: "date="+choose_date,
        success: function(msg){
            $("#agenda_content").html(msg);
        }
    });       
}
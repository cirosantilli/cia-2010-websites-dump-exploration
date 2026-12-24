$(document).ready(function() {

    $(".rollover").hover(
        function() { this.src = this.src.replace("_off", "_on");
    },
        function() { this.src = this.src.replace("_on", "_off");
    });

    $('.productimages').click(function() {
        var imagename = jQuery(this).attr("id");
        $('img#main').attr("src","/assets/images/products/lg/"+imagename+".jpg");
    });

    //$('.optionstable td:nth-child(1), .additionaloptionstable td:nth-child(1), .relateditemstable td:nth-child(1)').css("width","65px");
    //$('.prodlisttable td:nth-child(1)').css("width","90px");

    $(".nav1").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav1.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav2").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav2.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav3").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav3.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav4").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav4.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav5").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav5.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav6").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav6.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav7").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav7.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });
    $(".nav8").hover(function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav8.png)");
    }, function(){
        $(".menu-preview").css("background-image", "url(/assets/images/nav0.png)");
    });

    var quickMenu = {
        sensitivity: 3,
        interval: 200,
        timeout: 200,
        over: function() {
            $(this).find("div").show().find("ul").stop(true, true).slideDown("fast");
        },
        out: function() {
            $(this).find("ul").stop(true, true).slideUp("fast", function(){$(this).parent().hide();});
	}
    };
    $(".menu .menu-nav ul li").has("ul:not(:animated)").hoverIntent(quickMenu);

    $("#inquire-now").dialog({
        autoOpen: false,
        height: 850,
        width: 750,
        modal: true
    });

    $('form#inquire_now').live('submit', function()
    {
        $(this).ajaxSubmit({
            dataType: 'json',
            success: function(r)
            {
                console.log('success: '+r.success);
                if (r.success===true)
                {
                    $('div#inquire-now').dialog('close');
                    showMessage('Thank you for inquiring about this product. One of our representatives will contact you shortly');
                    clear_form_elements('form#inquire_now');
                    $('input#inquire').removeAttr('disabled');
                }
                else
                {
                    $('input#inquire').removeAttr('disabled');
                    showMessage(r.error);
                }
            }
        });
        $('input#inquire').attr('disabled','disabled');
        return false;
    });
    
    $('.dialog-message').dialog(
    {
        title: "Notice",
        bgiframe: true,
        autoOpen: false,
        resizable: false,
        draggable: false,
        modal: true,
        minWidth: 400,
        minHeight: 120,
        show: "fade",
        hide: "fade",
        buttons: {
            "Ok":function()
            {
                $(this).dialog("close");            
            }
        }
    });
    
    $('a#inquire').click(function() {
        $('#inquire-now').dialog("open");
        return false;
    });
});

function MM_jumpMenu(targ,selObj,restore){ //v3.0
  eval(targ+".location='"+selObj.options[selObj.selectedIndex].value+"'");
  if (restore) selObj.selectedIndex=0;
}

function showMessage(msg){
    $(".dialog-message").html(msg);
    $(".dialog-message").dialog("open");
    return false;
}

function clear_form_elements(ele) {
    $(ele).find(':input').each(function() {
        switch(this.type) {
            case 'password':
            case 'select-multiple':
            case 'select-one':
            case 'text':
            case 'textarea':
                $(this).val('');
                break;
            case 'checkbox':
            case 'radio':
                this.checked = false;
        }
    });
    return false;
}
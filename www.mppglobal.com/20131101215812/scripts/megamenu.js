$(document).ready(function () {

    function baseUrl() {
        var href = window.location.href.split('/');
        return href[0] + '//' + href[2] + '/';
    }
    
    $('#loginform').submit(function (e) {
        return false;
    });

    $('.contactButton').submit(function (e) {
        return false;
    });

    $('.closeModal').submit(function (e) {
        return false;
    });

    $('#fancybox-close').click(function (e) {
        $('.closeModal').click();
       
    });

    $('.contactButton').leanModal({ top: 25, overlay: 0.55, closeButton: ".closeModal" });

    $('#contactUsFormSubmitBtn').click(function (e) {
        e.preventDefault(); //prevent default form submit
        
        if (validateCaptcha()) {
            $('.closeModal').click();
            //var topic = $('#contactUsFormTopic :selected').text();
            //var firstName = $('#contactUsFormFirstName').val();
            //var lastName = $('#contactUsFormLastName').val();
            //var email = $('#contactUsFormEmail').val();
            //var company = $('#contactUsFormComapny').val();
            //var phone = $('#contactUsFormPhone').val();
            //var message = $('#contactUsFormMessage').val();
            //var signupNewsletter = $('#contactUsFormSignUpForNews').is(':checked');
            
            //$.ajax({
            //    type: "POST",
            //    url: baseUrl() + "umbraco/webservices/mailingservice.asmx/ContactUs",
            //    data: "{'topic': '" + topic + "' ,'firstName': '" + firstName + "', 'lastName': '" + lastName + "', 'email' : '" + email + "','company' : '" + company + "','phone' : '" + phone + "','messageText' : '" + message + "','signUpForNewsletter' : '" + signupNewsletter + "'}",
            //    contentType: "application/json; charset=utf-8",
            //    dataType: "json",
            //    async: true,
            //    success: function (response) {
            //        //$("#dialog").text("Thank you for contacting us");
            //        $("#contactUsPopUp").dialog({ show: "slow", modal: true });
            //        $("#contactUsPopUp").dialog("option", "title", "MPP Global");
            //    },
            //    failure: function (errMsg) {
            //    }
            //});
                $.ajax({
                    url: 'https://www.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8',
                    type: 'post',
                    dataType: 'json',
                    data: $('form#loginform').serialize(),
                    success: function (data) {
                    }
                })

                $("#contactUsPopUp").dialog({ show: "slow", modal: true });
                $("#contactUsPopUp").dialog("option", "title", "MPP Global");
        }
    });

    $('.newsletterSignUpfirstname').keyup(function () {
        $(".newsletterSignUpfirstname").val($(this).val());
    });
    $('.newsletterSignUpsurname').keyup(function () {
        $(".newsletterSignUpsurname").val($(this).val());
    });
    $('.newsletterSignUpemailContact').keyup(function () {
        $(".newsletterSignUpemailContact").val($(this).val());
    });

    $(".newsletterSignUpIndustry").change(function () {
        $(".newsletterSignUpIndustry").val($(this).val());
    });

    $('.newsletterSignUpBtn').submit(function (e) {
        return false;
    });

    $("#loginform").submit(function (e) {
        e.preventDefault(); //prevent default form submit
    });

    $('.newsletterSignUpBtn').click(function (event) {
        event.preventDefault();
        var industry = $('#newsletterSignUpIndustry1 :selected').text();
        var firstName = $('.newsletterSignUpfirstname').val();
        var lastName = $('.newsletterSignUpsurname').val();
        var email = $('.newsletterSignUpemailContact').val();

        //$.ajax({
        //    type: "POST",
        //    url: baseUrl() + "umbraco/webservices/MailingService.asmx/NewsLetterSignup",
        //    data: "{'firstName': '" + firstName + "', 'lastName': '" + lastName + "', 'industry' :'" + industry + "', 'email' : '" + email + "' }",
        //    contentType: "application/json; charset=utf-8",
        //    dataType: "json",
        //    async: true,
        //    success: function (response) {
        //        $('.newsletterSignUpfirstname').val('');
        //        $('.newsletterSignUpsurname').val('');
        //        $('.newsletterSignUpemailContact').val('');

        //        //$("#dialog").text("Thank you for submitting your email");
        //        $("#subscribePopUp").dialog({ show: "slow", modal: true });
        //        $("#subscribePopUp").dialog("option", "show", "slow");
        //        $("#subscribePopUp").dialog("option", "title", "MPP Global");
        //    },
        //    failure: function (errMsg) {
        //    }
        //});
       
        $.ajax({
            url: 'https://www.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8',
            type: 'post',
            dataType: 'json',
            data: $('#newsLetterForm').find('input:text, input:checkbox, select, textarea, input[type=hidden]').serialize(),
            success: function (data) {
            }
        })

        $("#subscribePopUp").dialog({ show: "slow", modal: true });
        $("#subscribePopUp").dialog("option", "show", "slow");
        $("#subscribePopUp").dialog("option", "title", "MPP Global");
    });

    loopMenuPartnerLogos();
    // set interval
    var tid = setInterval(loopMenuPartnerLogos, 8000);


    function loopMenuPartnerLogos() {
        if ($('#set1').is(':visible')) {
            $('#set1').hide('slide', { direction: 'left' }, 2000, function () {
                $('#set2').show();
            });
        }
        else {
            $('#set2').hide('slide', { direction: 'left' }, 2000, function () {
                $('#set1').show();
            });
        }
    }

    $("header nav li.primary").each(function () {
        $(this).mouseover(function () {
            $(".ImgsWrap").css("z-index", "0");
            $(".ImgsWrap").css("top", "-25px");
        });

        $(this).mouseout(function () {
            $(".ImgsWrap").css("z-index", "1");
            $(".ImgsWrap").css("top", "-55px");
        });
    });

    $(".nav-dd").each(function () {
        ddWidth = 0;
        navDd = $(this);
        navLi = navDd.parent();
        tallest = 0;
        tallest2 = 0;
        /* LGEIS-705: Create new sub-category "All Microwaves", "Tutti i microonde" 201301015 parkminsuk modify*/
        tallest3 = 0;
        $("li.columnC,li.columnD ", this).each(function () {
            $("ul li:first-child", this).css({
                "border-top": "0px"
            })
        });



        $("li.columnC ul li", this).each(function () {
            if (tallest2 < 150) {
                //tallest2 = 150
            }
        });
        $("li.columnC ul li", navDd).each(function () {
            $(this).css({
                height: tallest2
            })
        });
        $("li.columnD > ul li.addlinkClm", this).each(function () {
            if ($(this).find("> ul").length > 0) {
                tallest3 = tallest3 < $(this).find('ul').innerHeight() + 155 ? $(this).find('ul').innerHeight() + 155 : tallest3;
                $(this).css("height", tallest3);
            } else {
                //tallest3 = 150;
                $(this).css("height", tallest3);
                //$(this).find('h5').css({"text-align":'center',"padding-left":"0"});

            }
        });
        $("li.columnA, li.columnB, li.columnC, li.columnD", this).each(function () {
            ddWidth += $(this).outerWidth(true);
            tallest = tallest < $(this).innerHeight() ? $(this).innerHeight() : tallest;
        });
        if ($("li.callout", this).length < 1) {
            tallest += 24
        }
        $("li.columnA, li.columnB, li.columnC, li.columnD", navDd).each(function () {
            $(this).css({
                height: tallest
            })
        });
        /* //LGEIS-705: Create new sub-category "All Microwaves", "Tutti i microonde" 201301015 parkminsuk modify*/
        $("li.callout", navDd).each(function () {
            $(this).css({
                height: tallest + 24
            });
        });
        pgWidth = 960;
        navPos = navLi.position().left;
        navLoc = Math.ceil((navPos / pgWidth) * 100);
        navWidth = ddWidth + 5;

        /* SMG-3315 Global Navigation broken at Chrome : kosangin modify */
        overTwidth = navWidth - pgWidth;
        overSlen = navLi.find('ul.nav-dd > li').length;
        overDwidth = Math.ceil(overTwidth / overSlen);

        /* ADD Code for GNB ddWidth Adjust /youngyoukwon /2012-09-11 .S */
        var navLiWidth = navLi.width();
        var subWidth = ddWidth - navLiWidth;
        if ((subWidth) < 5) { navWidth = navWidth + 4; }
        /* ADD Code for GNB ddWidth Adjust /youngyoukwon /2012-09-11 .E */

        liWidth = navLi.outerWidth(true);

        if (navWidth >= pgWidth) {
            navWidth = pgWidth;

            //$("li.columnA, li.columnB, li.columnC", navDd).each(function () {
            //    $(this).css({ width: $(this).width() - (overDwidth) });
            //});

            //cddwidth = 0;
            //overcddwidth = cddwidth + ($('li.columnB div:not(.img)', navDd).parents().width());
            //overcddlen = $('li.columnB div:not(.img)', navDd).length;

            //$('li.columnB div:not(.img)', navDd).each(function () {
            //    cddwidth = cddwidth + $(this).outerWidth();
            //});
            //overcddwidth = cddwidth - $('li.columnB div:not(.img)', navDd).parents().width();
            //overcddTwidth = Math.ceil((overcddwidth / overcddlen));
            //$('li.columnB div:not(.img)', navDd).each(function () {
            //    $(this).css({ width: $(this).width() - (overcddTwidth), height: $(this).height() + 30 });
            //});
            /* SMG-3315 Global Navigation broken at Chrome : kosangin modify */
        }
        navDd.width(navWidth);
        centerWidth = -(navWidth / 2) + (liWidth / 2);
        navLi.css({
            width: navLi.width()
        });
        //$("a.primary", navLi).css({
        //    width: navLi.width(),
        //    position: "absolute",
        //    "z-index": 1101,
        //    left: 0
        //});
        if (navLoc < 50) {
            navDd.css({
                left: "-1px"
            });
            if (navWidth > (pgWidth - navPos)) {
                subWidth = navWidth - (pgWidth - navPos) + 4;
                newPos = -subWidth;
                navDd.css({
                    left: newPos
                })
            }
        } else {
            navDd.css({
                right: "-1px"
            });
            subPosi = parseInt(navPos + navLi.outerWidth());
            if (0 < (navWidth - subPosi)) {
                subWidth = navWidth - subPosi + 2;
                newPos = -subWidth;
                navDd.css({
                    right: newPos
                })
            }
        }

        $(".columnE", this).each(function () {
            $(this).css({
                "border-top": "1px dotted #ccc"
            })
        });

        //navLi.bind("mouseenter", function () {
        //    navDd = $(".nav-dd", $(this));
        //    $("img", this).each(function () {
        //        img = $(this);
        //        if (img.attr("src") == "/lg3-common/images/b.gif") {
        //            img.attr("src", img.data("src"))
        //        }
        //        img.css({
        //            visibility: "visible"
        //        })
        //    })
        //    navDd.css({
        //        border: "1px solid #ccc"
        //    })
        //    $("a.primary", this).css({
        //        height: 37
        //    })
        //    if (!head.csstransitions) {
        //        navDd.stop().animate({
        //            "max-height": "600px"
        //        }, "slow")
        //    }
        //    lg.loadImages()
        //}).bind("mouseleave", function (b) {
        //    navDd.css({
        //        "border-top": "0px",
        //        "border-bottom": "0px"
        //    });
        //    $("a.primary", this).css({
        //        height: 26
        //    });
        //    if (!head.csstransitions) {
        //        navDd.stop().animate({
        //            "max-height": "0px"
        //        }, "fast")
        //    }

        //});
    });

});

//Validate the Recaptcha' Before continuing with POST ACTION
function validateCaptcha() {
    var challengeField = $("input#recaptcha_challenge_field").val();
    var responseField = $("input#recaptcha_response_field").val();

    var html = $.ajax({
        type: "POST",
        url: "/umbraco/webservices/GoogleCaptchaService.asmx/ValidateCaptcha",
        data: "{'challenge': '" + challengeField + "' ,'response': '" + responseField + "' }",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: false,
        success: function (response) {
            
        },
        failure: function (errMsg) {
            
        }
    }).responseText;

    var data = $.parseJSON(html);

    if (data.d == "Success") {
        $('#capthaResultWrapper').hide();
        return true;
    } else {
        $('#capthaResultWrapper').show();
        $('#loginmodal').height(600);
        $("#captchaResult").html("<p style=\"color:red\">The security code you entered did not match. Please try again.</p>");
        Recaptcha.reload();
        return false;
    }
}
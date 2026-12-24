/// <reference path="jquery-1.3.2-vsdoc2.js"/>
//主导航栏选中状态显示
jQuery(document).ready(function() {
    var tmp = jQuery("#i_nav_ul");
    var the_host = "http://" + window.location.host;
    var the_href = window.location.href;
    tmp.find("li").removeClass("current");
    if (the_href == the_host + "/index.aspx" || the_href == the_host + "/") {
        tmp.find("li").eq(0).addClass("current");
    }
    else if (the_href.indexOf(the_host = "/company") != -1) {
        tmp.find("li").eq(1).addClass("current");
    }
    else if (the_href.indexOf(the_host = "/supply") != -1) {
        tmp.find("li").eq(2).addClass("current");
    }
    else if (the_href.indexOf(the_host = "/General") != -1) {
        if (window.location.search == "?id=0" || window.location.search.indexOf("tpid=0") != -1) {
            tmp.find("li").eq(3).addClass("current");
        }
        else if (window.location.search == "?id=1" || window.location.search.indexOf("tpid=1") != -1) {
            tmp.find("li").eq(4).addClass("current");
        }
        else if (window.location.search == "?id=2" || window.location.search.indexOf("tpid=2") != -1) {
            tmp.find("li").eq(5).addClass("current");
        }
        else if (window.location.search == "?id=3" || window.location.search.indexOf("tpid=3") != -1) {
            tmp.find("li").eq(6).addClass("current");
        }
    }
    else if (the_href.indexOf(the_host = "/news") != -1) {
        tmp.find("li").eq(7).addClass("current");
    }
    else if (the_href.indexOf(the_host = "/Job") != -1) {
        tmp.find("li").eq(8).addClass("current");
    }
    else if (the_href.indexOf(the_host = "/exhibition") != -1) {
        tmp.find("li").eq(9).addClass("current");
    }
});
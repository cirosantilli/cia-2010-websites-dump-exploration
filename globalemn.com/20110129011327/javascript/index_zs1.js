/// <reference path="jquery-1.3.2-vsdoc2.js"/>
//主页-->供应信息
jQuery(document).ready(function() {
    var tmp = jQuery(".zs1").eq(0).find("div");
    var div_count = tmp.size();
    tmp.each(function(i) {
        jQuery(this).find("a").each(function(j) {
            if (j > 9) {
                jQuery(this).hide();
            }
        });
        if ((i + 1) % 3 == 0) {
            if (i + 1 == div_count) {
                jQuery(this).removeClass("zs1dtop").addClass("zs1e");
            }
            else {
                jQuery(this).removeClass("zs1dtop").addClass("zs1dr");
            }
        }
        else if ((i + 1) > (div_count - 3)) {
            jQuery(this).removeClass("zs1dtop").addClass("zs1d");
        }
    });
});
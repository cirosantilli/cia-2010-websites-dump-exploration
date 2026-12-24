/// <reference path="jquery-1.3.2-vsdoc2.js"/>
///-----top_ad_1220ad   的值在需要显示广告的页面中设定
///	<summary>
///		隐藏广告
///	</summary>
///	<param name="wait_time" type="Int">
///		等待时间
///	</param>
///	<param name="wait_time_m" type="Int">
///		用户停止动画后的等待时间
///	</param>
///	<param name="change_time" type="Int">
///		动画持续时间
///	</param>
///	<param name="img_h" type="Int">
///		图片高度
///	</param>
function hidd_ad(wait_time,wait_time_m, change_time, img_h) {
    try {
        if (top_ad_1220ad) {
        }
    }
    catch (err) {
        jQuery("#top_ad").hide();
        return;
    }
    jQuery("#top_ad").unbind("mouseover");
    jQuery("#top_ad").bind("mouseover", function() {
        jQuery("#top_ad").stop();
        var the_h = jQuery("#top_ad").height();
        var sub_time = ((img_h - the_h) / img_h) * change_time;
        jQuery("#top_ad").animate({ height: img_h + 'px' }, change_time, function() {
            jQuery("#top_ad").stop();
        });
    });
    jQuery("#top_ad").unbind("mouseout");
    jQuery("#top_ad").bind("mouseout", function() {
        jQuery("#top_ad").stop();
        var the_h = jQuery("#top_ad").height();
        var sub_time = ((img_h - the_h) / img_h) * change_time;
        jQuery("#top_ad").animate({ height: img_h + 'px' }, change_time, function() {
            jQuery("#top_ad").stop();
            hidd_ad(wait_time_m, wait_time_m, change_time, img_h);
        });
    });
    setTimeout(function() {
        jQuery("#top_ad").animate({ height: '0' }, change_time, function() {
            jQuery(this).hide();
        });
    }, wait_time);
}
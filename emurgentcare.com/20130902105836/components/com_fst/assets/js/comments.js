
var fst_comment_add = false;

function commentFormRedirect() {

    fQuery("#addcommentform").submit(function (event) {
        event.preventDefault();

        if (fst_comment_add)
            return false;

        fst_comment_add = true;
        /*if (fQuery('#comment_name').val() == "" || fQuery('#comment_body').val() == "") {
        alert("<?php echo JText::_('YOU_MUST_ENTER_A_NAME_AND_COMMENT'); ?>");
        return;
        }*/

        var $form = fQuery(this),
        term = $form.find('input[name="s"]').val(),
        url = $form.attr('action');
        fQuery('#addcomment').attr("disabled", true);

        fQuery.post(url, fQuery("#addcommentform").serialize(),
            function (data) {

                var reevent = false;
                var result = JSON.parse(data);

                // update comments display
                fQuery('.fst_comments_result').each(function () {
                    if (result['display'] == "before") {
                        fQuery(this).html(result['comment'] + fQuery(this).html());
                    } else if (result['display'] == "after") {
                        fQuery(this).html(fQuery(this).html() + result['comment']);
                    } else if (result['display'] == "replace") {
                        fQuery(this).html(result['comment']);
                    }
                });

                // update form display
                if (result['form_display'] == "replace") {
                    fQuery('#add_comment').html(result['form']);
                    reevent = true;
                } else if (result['form_display'] == "clear_comment") {
                    fQuery('#comment_body').val("");
                    fQuery('#addcomment').attr("disabled", false);
                }

                if ($('captcha_cont') && typeof Recaptcha != "undefined") {
                    Recaptcha.create("6LcQbAcAAAAAAHuqZjftCSvv67KiptVfDztrZDIL", $('captcha_cont'));
                }

                if (reevent) {
                    commentFormRedirect();
                }

                if (result['valid'] == 0)
                    fQuery('#commentaddbutton').click();

                sortCommentHeights();

                fst_comment_add = false;
            }
        );

    });

    fQuery("#editcommentform").submit(function (event) {
        event.preventDefault();

        var $form = fQuery(this),
        term = $form.find('input[name="s"]').val(),
        url = $form.attr('action');
        var commentid = fQuery('#canceledit').attr('commentid');

        fQuery.post(url, fQuery("#editcommentform").serialize(),
            function (data) { 
                var newcomment = fQuery(data);
                newcomment.insertAfter(fQuery('#fst_comment_' + commentid));
                fQuery('#fst_comment_' + commentid).remove();
                sortCommentHeights();
            }
        );

    });
}

function sortCommentHeights() {
    fQuery('.fst_comment').each(function () {
        var baseheight = fQuery(this).innerHeight();
        var top = parseInt(fQuery(this).css('padding-top').replace('px', ''));
        if (top) {
            baseheight -= top;
        } else {
            top = 0;
        }
        var bottom = parseInt(fQuery(this).css('padding-bottom').replace('px', ''));
        if (bottom) {
            baseheight -= bottom;
        } else {
            bottom = 0;
        }
        var height = fQuery(this).children('.fst_comment_left').outerHeight();
        height = Math.max(height, fQuery(this).children('.fst_kb_mod_this').outerHeight());
        height = Math.max(height, fQuery(this).children('.fst_comment_comment').outerHeight());

        var pad = height - baseheight + top;
        fQuery(this).css('padding-bottom', pad + 'px');
    });    
}

fQuery(document).ready(function () {
    commentFormRedirect();
    sortCommentHeights();
});

function fst_remove_comment(commentid) {
    fQuery('#fst_comment_' + commentid).css('background-color', '#ffeeee');
    fQuery('#fst_comment_' + commentid + '_cross').css('display', 'none');
    fQuery('#fst_comment_' + commentid + '_tick').css('display', 'inline');
    fQuery('#fst_comment_' + commentid + '_delete').css('display', 'inline');
    //var url = "<?php echo FSTRoute::x('&task=removecomment&commentid=XXCIDXX',false); ?>";
    var url = fQuery('#comments_urls').attr('removecomment');
    url = url.replace("XXCIDXX",commentid);
    fQuery.get(url);
}

function fst_approve_comment(commentid) {
    fQuery('#fst_comment_' + commentid).css('background-color', '#eeffee');
    fQuery('#fst_comment_' + commentid + '_cross').css('display', 'inline');
    fQuery('#fst_comment_' + commentid + '_tick').css('display', 'none');
    fQuery('#fst_comment_' + commentid + '_delete').css('display', 'none');
    //var url = "<?php echo FSTRoute::x('&task=approvecomment&commentid=XXCIDXX',false); ?>";
    var url = fQuery('#comments_urls').attr('url');
    url = url.replace("XXTASKXX", 'approvecomment');
    url = url.replace("XXCIDXX", commentid);
    fQuery.get(url);
}

function fst_delete_comment(commentid) {
    fQuery('#fst_comment_' + commentid).css('background-color', '#dddddd');
    fQuery('#fst_comment_' + commentid).html(fQuery('#comments_urls').attr('deleted'));
    //var url = "<?php echo FSTRoute::x('&task=deletecomment&commentid=XXCIDXX',false); ?>";
    var url = fQuery('#comments_urls').attr('url');
    url = url.replace("XXTASKXX", 'deletecomment');
    url = url.replace("XXCIDXX", commentid);
    fQuery.get(url);
}

function fst_edit_comment(commentid) {
    fQuery('#fst_comment_' + commentid).html(fQuery('#comments_urls').attr('wait'));
    //var url = "<?php echo FSTRoute::x('&task=editcomment&commentid=XXCIDXX',false); ?>";
    var url = fQuery('#comments_urls').attr('url');
    url = url.replace("XXTASKXX", 'editcomment');
    url = url.replace("XXCIDXX", commentid);
    fQuery('#canceledit').each(function() {
        var commentid = fQuery(this).attr('commentid');
        cancel_edit(commentid);
    });
    fQuery.get(url, function (data) {
        fQuery('#fst_comment_' + commentid).html(data);
        setup_edit_form();
    });
}
function setup_edit_form()
{
    commentFormRedirect();

    fQuery('#canceledit').click(function(ev) {
        ev.preventDefault();
        var commentid = fQuery(this).attr('commentid');
        cancel_edit(commentid);
    });
}
function cancel_edit(commentid)
{
    //var url = "<?php echo FSTRoute::x('&task=showcomment&commentid=XXCIDXX',false); ?>";
    var url = fQuery('#comments_urls').attr('url');
    url = url.replace("XXTASKXX", 'showcomment');
    url = url.replace('XXCIDXX', commentid);

    fQuery.get(url, function (data) {
        var newcomment = fQuery(data);
        newcomment.insertAfter(fQuery('#fst_comment_' + commentid));
        fQuery('#fst_comment_' + commentid).remove();
        sortCommentHeights();
        //fQuery('#fst_comment_' + commentid).html(data);
    });
}

//var fst_ident = '<?php echo JRequest::getVar("ident",0); ?>';
//var fst_published = '<?php echo JRequest::getVar("published",0); ?>';

var fst_ident = fQuery('#comments_urls').attr('ident');
var fst_published = fQuery('#comments_urls').attr('published');

function fst_moderate_refresh() {
    fst_ident = fQuery('#ident').val();
    fst_published = fQuery('#published').val();

    fQuery('#fst_moderate').html("<div class='fst_please_wait'>" + fQuery('#comments_urls').attr('wait') + "</div>");

    //var url = "<?php echo FSTRoute::x('&task=modinner&ident=XXXIDXX&published=XXPXX',false); ?>";
    var url = fQuery('#comments_urls').attr('refresh');
    url = url.replace('XXXIDXX', fst_ident);
    url = url.replace('XXPXX',fst_published);

    fQuery.get(url, function (data) {
        fQuery('#fst_moderate').html(data);
        sortCommentHeights();
    });
}

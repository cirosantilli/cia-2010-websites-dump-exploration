function Next() {
   if($('#first').css('display') == 'block') {
     $('#first').hide();
     $('#second').show();
     $('#third').hide();
     $('#second_img').attr('src', '/images/BlueBulleth.jpg');
     $('#first_img').attr('src', '/images/BlackBulleth.jpg');
     $('#third_img').attr('src', '/images/BlackBulleth.jpg');
   }
   else if($('#second').css('display') == 'block') {
     $('#first').hide();
     $('#second').hide();
     $('#third').show();
     $('#third_img').attr('src', '/images/BlueBulleth.jpg');
     $('#first_img').attr('src', '/images/BlackBulleth.jpg');
     $('#second_img').attr('src', '/images/BlackBulleth.jpg');
   } 
}

function Previous() {
   if($('#second').css('display') == 'block') {
     $('#first').show();
     $('#second').hide();
     $('#third').hide();
     $('#first_img').attr('src', '/images/BlueBulleth.jpg');
     $('#second_img').attr('src', '/images/BlackBulleth.jpg');
     $('#third_img').attr('src', '/images/BlackBulleth.jpg');
   }
   else if($('#third').css('display') == 'block') {
     $('#first').hide();
     $('#second').show();
     $('#third').hide();
     $('#second_img').attr('src', '/images/BlueBulleth.jpg');
     $('#first_img').attr('src', '/images/BlackBulleth.jpg');
     $('#third_img').attr('src', '/images/BlackBulleth.jpg');
   }
}

function First() {
     $('#first').show();
     $('#second').hide();
     $('#third').hide();
     $('#first_img').attr('src', '/images/BlueBulleth.jpg');
     $('#second_img').attr('src', '/images/BlackBulleth.jpg');
     $('#third_img').attr('src', '/images/BlackBulleth.jpg');
}

function Second() {
     $('#first').hide();
     $('#second').show();
     $('#third').hide();
     $('#second_img').attr('src', '/images/BlueBulleth.jpg');
     $('#first_img').attr('src', '/images/BlackBulleth.jpg');
     $('#third_img').attr('src', '/images/BlackBulleth.jpg');

}
function Third() {
     $('#first').hide();
     $('#second').hide();
     $('#third').show();
     $('#third_img').attr('src', '/images/BlueBulleth.jpg');
     $('#second_img').attr('src', '/images/BlackBulleth.jpg');
     $('#first_img').attr('src', '/images/BlackBulleth.jpg');
}

/*---------------------------------------*/
// ClickTale Top part
var WRInitTime=(new Date()).getTime();
/*---------------------------------------*/
// ** AJAX and javascript functions for selecting places and dates


function ajax_delivery_country() {		// Create table with delivery locations in country
  var selected_country = $('#ie_delivery_country').val();
  $('#ie_delivery_location').find('option').remove().end();

  $.ajax({
		url:'/java_ajax/select_dates.php',
		data:'selected_country='+selected_country,
		success:function(msg) {$('#ie_delivery_location').html(msg);}
	});
}


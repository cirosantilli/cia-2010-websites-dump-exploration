$(document).ready(function() {

  // get the action filter option item on page load
	var $filterDietType = $('#filterDiets li.active a').attr('class');
  var $filterIngrType = $('#filterIngredients li.active a').attr('class');
	var $filterAlleType = $('#filterAllergen li.active a').attr('class');

  // get and assign the ourHolder element to the
	// $holder varible for use later
  var $holder = $('ul.ourHolder');

  // clone all items within the pre-assigned $holder element
  var $data = $holder.clone();
	
	$('#filterDiets li a').click(function(d) {
		// reset the active class on all the buttons
		$('#filterDiets li').removeClass('active');
		
		$('#filterIngredients li').removeClass('active');
		$('#filterIngredients').find('li a[class="all"]').parent().addClass('active');
		var $filterIngrType = "all";
		
		$('#filterAllergen li').removeClass('active');
		$('#filterAllergen').find('li a[class="all"]').parent().addClass('active');
		var $filterAlleType = "all";
	  
		// assign the class of the clicked filter option
		// element to our $filterType variable
		var $filterDietType = $(this).attr('class');
		
		$(this).parent().addClass('active');
		
			if ($filterDietType == 'all') {
			// assign all li items to the $filteredData var when
			// the 'All' filter option is clicked
			var $dietFilteredData = $data.find('li');
		}
		else {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $dietFilteredData = $data.find('li[diet-type*=' + $filterDietType + ']');
		}
		
		// call quicksand and assign transition parameters
		$holder.quicksand($dietFilteredData, {
			duration: 800,
			easing: 'easeInOutQuad'
		});
		return false;
	});

  // attempt to call Quicksand when a filter option
	// item is clicked
	$('#filterIngredients li a').click(function(i) {
		// reset the active class on all the buttons
		$('#filterIngredients li').removeClass('active');
		
		
		$('#filterAllergen li').removeClass('active');
		$('#filterAllergen').find('li a[class="all"]').parent().addClass('active');
		var $filterAlleType = "all";
		
		// assign the class of the clicked filter option
		// element to our $filterType variable
		var $filterIngrType = $(this).attr('class');
		$(this).parent().addClass('active');
		
		var $filterDietType = $("#filterDiets li.active a").attr('class');

		
		if ($filterDietType == 'all' && $filterIngrType == 'all') {
			// assign all li items to the $filteredData var when
			// the 'All' filter option is clicked
			var $ingrFilteredData = $data.find('li');
		}
		else if ($filterDietType == 'all' && $filterIngrType != 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $ingrFilteredData = $data.find('li[ingr-type=' + $filterIngrType + ']');
		}
		else if ($filterDietType != 'all' && $filterIngrType == 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $ingrFilteredData = $data.find('li[diet-type*=' + $filterDietType + ']');
		}
		else {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $ingrFilteredData = $data.find('li[ingr-type=' + $filterIngrType + '][diet-type*=' + $filterDietType + ']');
		}

		if ($ingrFilteredData.length < 1) {
		alert (" No Values");
		}
		
		// call quicksand and assign transition parameters
		$holder.quicksand($ingrFilteredData, {
			duration: 800,
			easing: 'easeInOutQuad'
		});
		return false;
	});


  // attempt to call Quicksand when a filter option
	// item is clicked
	$('#filterAllergen li a').click(function(l) {
		// reset the active class on all the buttons
		$('#filterAllergen li').removeClass('active');
		
		// assign the class of the clicked filter option
		// element to our $filterType variable
		var $filterAlleType = $(this).attr('class');
		$(this).parent().addClass('active');
		
		var $filterDietType = $("#filterDiets li.active a").attr('class');
		var $filterIngrType = $("#filterIngredients li.active a").attr('class');

		
		if ($filterDietType == 'all' && $filterIngrType == 'all' && $filterAlleType == 'all') {
			// assign all li items to the $filteredData var when
			// the 'All' filter option is clicked
			var $alleFilteredData = $data.find('li');
		}
		else if ($filterDietType == 'all' && $filterIngrType == 'all' && $filterAlleType != 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[alle-type*=' + $filterAlleType + ']');
		}
		else if ($filterDietType == 'all' && $filterIngrType != 'all' && $filterAlleType == 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[ingr-type=' + $filterIngrType + ']');
		}
		else if ($filterDietType == 'all' && $filterIngrType != 'all' && $filterAlleType != 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[ingr-type=' + $filterIngrType + '][alle-type*=' + $filterAlleType + ']');
		}
		else if ($filterDietType != 'all' && $filterIngrType == 'all' && $filterAlleType == 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[diet-type*=' + $filterDietType + ']');
		}
		else if ($filterDietType != 'all' && $filterIngrType == 'all' && $filterAlleType != 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[diet-type*=' + $filterDietType + '][alle-type*=' + $filterAlleType + ']');
		}
		else if ($filterDietType != 'all' && $filterIngrType != 'all' && $filterAlleType == 'all') {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[diet-type*=' + $filterDietType + '][ingr-type=' + $filterIngrType + ']');
		}
		else {
			// find all li elements that have our required $filterType
			// values for the ingr-type element
			var $alleFilteredData = $data.find('li[diet-type*=' + $filterDietType + '][ingr-type=' + $filterIngrType + '][alle-type*=' + $filterAlleType + ']');
		}

		if ($alleFilteredData.length < 1) {
		alert (" No Values");
		}
		// call quicksand and assign transition parameters
		$holder.quicksand($alleFilteredData, {
			duration: 800,
			easing: 'easeInOutQuad'
		});
		return false;
	});
});

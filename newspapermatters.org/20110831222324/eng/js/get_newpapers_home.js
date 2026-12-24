/**
 * @author Administrador
 */
$(document).ready(function (){	
	// Get newspapers by country
	function get_newspapers_by_country(_id_country)
	{				
		$("#newspaper_id").load(
    	"main.php?act=getNewspapersByCountry", 
			{id_country:_id_country}
		); 
	}
	
	$("#newspaper_country").change(function(){		
    get_newspapers_by_country(this.value);
	});	
  
	
	// Buscar análisis
	$("#btSearch").click(function(){		
    param1 = document.form1.texto.value;
		param2 = document.form1.newspaper_id.value;
		param3 = document.form1.newspaper_country.value;
		//alert(param1 + '-' + param2 + '-' + param3);
    getAnalyses(param1, param2, param3);						
	});
	
	// Obtener análisis de la BBDD
	function getAnalyses(_texto, _newspaper_id, _newspaper_country)
	{				
		$("#content_search").load(
    	"main.php?act=getAnalyses", 
			{texto:_texto,
			newspaper_id:_newspaper_id,
			newspaper_country:_newspaper_country}
		); 
		
	}	
	
	// Get Most Commented Newspapers
	function getMostCommentedNewspapers(_id_country)
	{				
		//alert(_id_country);
		$("#result_mostCommentedNewspapers").load(
    	"main.php?act=getMostCommentedNewspapers", 
			{id_country:_id_country}
		); 
	}
	
	$("#id_country_mcn").change(function(){		    
		getMostCommentedNewspapers(this.value);
	});
	
	function set_mcn()
	{
			// Asignamos el valor al select
			$("#id_country_mcn").val(id_mcn);
			getMostCommentedNewspapers($("#id_country_mcn").val());
	}
  set_mcn();
  
  /*---------------------------------------------------------------------------------------------------------*/
  // Get The best NM analysts 
	function getBestNMAnalysts(_id_country)
	{				
		//alert(_id_country);
		$("#result_bestNMAnalysts").load(
    	"main.php?act=getBestNMAnalysts", 
			{id_country:_id_country}
		); 
	}
	
	$("#id_country_bnma").change(function(){		    
		getBestNMAnalysts(this.value);
	});
	
	function set_bnma()
	{
			// Asignamos el valor al select
			$("#id_country_bnma").val(id_mcn);
			getBestNMAnalysts($("#id_country_bnma").val());
	}
  set_bnma();
  
  /*---------------------------------------------------------------------------------------------------------*/
  // Get Most Active civic platforms  
	function getMostActiveCP(_id_country)
	{				
		//alert(_id_country);
		$("#result_mostActiveCP").load(
    	"main.php?act=getMostActiveCP", 
			{id_country:_id_country}
		); 
	}
	
	$("#id_country_macp").change(function(){		    
		getMostActiveCP(this.value);
	});
	
	function set_macp()
	{
			// Asignamos el valor al select
      $("#id_country_macp").val(id_mcn);
			getMostActiveCP($("#id_country_macp").val());
	}
  set_macp();
});
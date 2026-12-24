function computeServiceTaxes(total)
{
  var avt_total = roundNumber((avt * .01) * (total), 2);
  var tps_total = roundNumber((tps * .01) * (avt_total + total), 2);
  var tvq_total =roundNumber((tvq * .01) * (avt_total + tps_total + total), 2);
  $('#service_taxes').html('$'+number_format(avt_total+tps_total+tvq_total, 2));
  return avt_total+tps_total+tvq_total;
}

function roundNumber(num, dec) {
	var result = Math.round(num*Math.pow(10,dec))/Math.pow(10,dec);
	return result;
}
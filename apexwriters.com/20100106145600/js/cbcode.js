function googlecartBeforeAdd(item, index, newQuantity, opt_node) {
  if (newQuantity>1)
    return false;
  return true;
}
function googlecartAfterRemove(item, index) {
  processCart();
}
function googlecartAfterAdd(item, index) {
  processCart();
}

var prefix = '**';
var suffix = ' OFF ** ';
function removeSavings() {
  var items = googlecart.getItems();
  for (i=0; i<items.length;i++) {
    var item = items[i];
    var title = item.getTitle();
    var idx = title.indexOf(suffix);
    if (idx != -1) {
      item.setTitle(title.substring(idx+suffix.length));
      var dct = parseFloat(title.substring(prefix.length,idx))/100.00;
      item.setPricePerUnit(item.getPricePerUnit()/(1-dct));
    }
  }
}
function applySavings() {
  var begindct = 20;
  var maxdct   = 40;
  var incrdct  = 05;
  var items = googlecart.getItems();
  for (i=0,j=0; i<items.length;i++) {
    var item = items[i];
    if (!item.isMarkedForRemoval()) {
      var dct = begindct+(j-1)*incrdct;
      if (j>0) {
        var title = item.getTitle();
        var dctamt = parseInt(item.getPricePerUnit()*dct)/100.00;
        item.setTitle(prefix+dct+'% ($'+dctamt+') '+suffix+title);
        item.setPricePerUnit(item.getPricePerUnit()-dctamt);
      }
      if (dct<maxdct) j++;
    }
  }
}
function processCart() {
  removeSavings();
  var items = googlecart.getItems();
  items.sort(sortItemsByPrice);
  applySavings();
  googlecart.saveCartAndRefreshWidget();
}
function sortItemsByPrice(a,b) {
  var x = a.getPricePerUnit();
  var y = b.getPricePerUnit();
  return ((x < y) ? 1 : ((x > y) ? -1 : 0));
}


function imgcb(imgcbid) {
  var imgelem = document.getElementById(imgcbid);
  if (imgelem.src.indexOf('spacer') != -1)
    imgelem.src = 'Images/check.gif';
  else
    imgelem.src = 'Images/spacer.gif';
}

function rush(rl,inrval,xr) {
  var aelem = document.getElementById('a_'+rl);
  var inrelem = document.getElementById('inr_'+rl);
  var usdelem = document.getElementById('usd_'+rl);
  var nelem = document.getElementById('n_'+rl);
  var df = document.forms["Buy_"+rl];
  var imgcbelem = document.getElementById('rs_'+rl);
  if (imgcbelem.src.indexOf('Images/check.gif') != -1) 
  { 
    inrelem.innerHTML = Math.round(inrelem.innerHTML-(-0.2*inrval));
    usdelem.innerHTML = Math.round(usdelem.innerHTML-(-0.2*inrval/xr));
    nelem.innerHTML = nelem.innerHTML.replace('package','package - Rush service');
    df.item_name_1.value = df.item_name_1.value + ' - Rush service';
    df.item_price_1.value = usdelem.innerHTML;
  }
  else
  {
    inrelem.innerHTML = Math.round(inrelem.innerHTML-0.2*inrval);
    usdelem.innerHTML = Math.round(usdelem.innerHTML-0.2*inrval/xr);
    nelem.innerHTML = nelem.innerHTML.replace('package - Rush service', 'package');
    df.item_name_1.value = df.item_name_1.value.replace(' - Rush service','');
    df.item_price_1.value = usdelem.innerHTML;
  }
}
function addsvc(rl,idpfx,svcname,amt,xr) {
  var inrelem = document.getElementById('inr_'+rl);
  var usdelem = document.getElementById('usd_'+rl);
  var nelem = document.getElementById('n_'+rl);
  var df = document.forms["Buy_"+rl];
  var imgcbelem = document.getElementById(idpfx+'_'+rl);
  if (imgcbelem.src.indexOf('Images/check.gif') != -1)
  {
    if (svcname.indexOf('?')!=-1)
    {
      var numr = numval(idpfx+'_num'+rl);
      svcname = svcname.replace('?',numr);
      nelem.innerHTML = nelem.innerHTML + ' + '+svcname;
      inrelem.innerHTML = Math.round(inrelem.innerHTML-(-1*amt*numr));
      usdelem.innerHTML = Math.round(usdelem.innerHTML-(-1.02*amt*numr/xr));
      df.item_price_1.value = usdelem.innerHTML;
    }
    else
    {
      nelem.innerHTML = nelem.innerHTML + ' + '+svcname;
      inrelem.innerHTML = Math.round(inrelem.innerHTML-(-1*amt));
      usdelem.innerHTML = Math.round(usdelem.innerHTML-(-1.02*amt/xr));
      df.item_price_1.value = usdelem.innerHTML;
    }
    df.item_name_1.value = nelem.innerHTML;
  } 
  else 
  {
    if (svcname.indexOf('?')!=-1)
    {
      var infoarr = replacewc(' + '+svcname,'',nelem.innerHTML);
      nelem.innerHTML = infoarr[0];
      inrelem.innerHTML = Math.round(inrelem.innerHTML-amt*infoarr[1]);
      usdelem.innerHTML = Math.round(usdelem.innerHTML-1.02*amt*infoarr[1]/xr);
      df.item_price_1.value = usdelem.innerHTML;
    }
    else
    {
      nelem.innerHTML = nelem.innerHTML.replace(' + '+svcname,'');
      inrelem.innerHTML = Math.round(inrelem.innerHTML-amt);
      usdelem.innerHTML = Math.round(usdelem.innerHTML-1.02*amt/xr);
      df.item_price_1.value = usdelem.innerHTML;
    }
    df.item_name_1.value = nelem.innerHTML;
  }
}
function replacewc(fnd,rpl,inp) {
  for (var k=0; k<=9; k++) 
  {
    var fndtemp = fnd.replace('?',''+k);
    if (inp.indexOf(fndtemp)!=-1)
    {
      return new Array(inp.replace(fndtemp,rpl),k);
    }
  }
  return new Array(inp,0);
}
function numval(idx) {
    numelem = document.getElementById(idx);
    numr = parseInt(numelem.value);
    if (isNaN(numr))
    {
      numr = 1;
    }
    else if (numr>3)
    {
      numr = 3;
    }
    numelem.value = numr;
    return numr;
}
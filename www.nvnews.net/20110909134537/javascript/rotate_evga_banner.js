function randInt(min,max)
{
     var div = (max - min) + 1
     var randNum = Math.random()
     for (var i = 0; i <= div - 1; i++)
     {
          if (randNum >= i / div && randNum < (i+1) / div)
          {return i + min}
     }
}


var abc = randInt(1,3);

if (abc == 1) {

document.write("<a href='http://www.evga.com/bannerad/banner.asp'><img src='http://www.nvnews.net/images/advertising/evga_geforce_8800_series.jpg' width='125' height='125' border='0' style='border: 0px solid #000000'></a>")
}

if (abc == 2) {

document.write("<a href='http://www.evga.com/bannerad/banner.asp'><img src='http://www.nvnews.net/images/advertising/evga_680i_lt_sli.jpg' width='125' height='125' border='0' style='border: 0px solid #000000'></a>")
}

if (abc == 3) {

document.write("<a href='http://www.evga.com/bannerad/banner.asp'><img src='http://www.nvnews.net/images/advertising/evga_geforce_8800_ultra.jpg' width='125' height='125' border='0' style='border: 0px solid #000000'></a>")
}
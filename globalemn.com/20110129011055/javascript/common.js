// 图片按比例自动伸缩脚本
var flag=false;
function DrawImage(ImgD, iwidth, iheight) {
    var image = new Image();
    image.src = ImgD.src;
    if (image.width > 0 && image.height > 0) {
        flag = true;
        if (image.width / image.height >= iwidth / iheight) {
            if (image.width > iwidth) {
                ImgD.width = iwidth;
                ImgD.height = (image.height * iwidth) / image.width;
            } else {
                ImgD.width = image.width;
                ImgD.height = image.height;
            }
            ImgD.alt = image.width + "×" + image.height;
        }
        else {
            if (image.height > iheight) {
                ImgD.height = iheight;
                ImgD.width = (image.width * iheight) / image.height;
            } else {
                ImgD.width = image.width;
                ImgD.height = image.height;
            }
            ImgD.alt = image.width + "×" + image.height;
        }
    }

    jQuery(ImgD).show();

}
//推荐产品导航切换
function showTops(topsType)
{
    var tops = new Array();
    tops[1] = document.getElementById('tab_01');
    tops[2] = document.getElementById('tab_02');
    tops[3] = document.getElementById('tab_03');
    var tds = new Array();
    tds[1] = document.getElementById('td1');
    tds[2] = document.getElementById('td2');
    tds[3] = document.getElementById('td3');
    for(var i=1;i<=3;i++)
    {
       tops[i].style.display = 'none';
       tds[i].className="";
    }
   tops[topsType].style.display = 'block';
   tds[topsType].className="current";
}

//产品详细页，
function showTops1(topsType)
{
    var tops = new Array();
    tops[1] = document.getElementById('tab_01');
    tops[2] = document.getElementById('tab_02');
    tops[3] = document.getElementById('tab_03');
    tops[4] = document.getElementById('tab_04');
    tops[5] = document.getElementById('tab_05');
    var tds = new Array();
    tds[1] = document.getElementById('td1');
    tds[2] = document.getElementById('td2');
    tds[3] = document.getElementById('td3');
    tds[4] = document.getElementById('td4');
    tds[5] = document.getElementById('td5');
    for(var i=1;i<=5;i++)
    {
       tops[i].style.display = 'none';
       tds[i].className="";
    }
   tops[topsType].style.display = 'block';
   tds[topsType].className="current";
}

//最新供求信息脚本
function a_showTops(topsType)
{
    var a_tops = new Array();
    a_tops[1] = document.getElementById('a_tab_01');
    a_tops[2] = document.getElementById('a_tab_02');
    var a_tds = new Array();
    a_tds[1] = document.getElementById('a_td1');
    a_tds[2] = document.getElementById('a_td2');
    for(var i=1;i<=2;i++)
    {
       a_tops[i].style.display = 'none';
       a_tds[i].className="";
    }
    a_tops[topsType].style.display = 'block';
    a_tds[topsType].className="current";
}

//分类搜索书签切换
function b_showTops(topsType)
{
var b_tops = new Array();
b_tops[1] = document.getElementById('b_tab_01');
b_tops[2] = document.getElementById('b_tab_02');
b_tops[3] = document.getElementById('b_tab_03');
b_tops[4] = document.getElementById('b_tab_04');
b_tops[5] = document.getElementById('b_tab_05');
var b_tds = new Array();
b_tds[1] = document.getElementById('b_td1');
b_tds[2] = document.getElementById('b_td2');
b_tds[3] = document.getElementById('b_td3');
b_tds[4] = document.getElementById('b_td4');
b_tds[5] = document.getElementById('b_td5');
for(var i=1;i<=5;i++)
{
   b_tops[i].style.display = 'none';
   b_tds[i].className="";
}
   b_tops[topsType].style.display = 'block';
   b_tds[topsType].className="current";
}



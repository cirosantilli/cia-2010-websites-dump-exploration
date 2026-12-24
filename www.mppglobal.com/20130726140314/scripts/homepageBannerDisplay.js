var homepageCurrentBannerIndex = 1;

$(document).ready(function() {
  setInterval("displayBannerDiv()", 5000);
});

function displayBannerDiv() {
  var totalBanners = $('#banners').children().size();
  if (homepageCurrentBannerIndex > 0) {
    $('#bannerDiv' + homepageCurrentBannerIndex ).hide();
  }
  
  if (homepageCurrentBannerIndex >= totalBanners) homepageCurrentBannerIndex  = 1;
  else homepageCurrentBannerIndex++;
  
  $('#bannerDiv' + homepageCurrentBannerIndex).show();
  //console.log('#bannerDiv' + homepageCurrentBannerIndex);
}

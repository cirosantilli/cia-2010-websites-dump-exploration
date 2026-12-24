function initNewsPager(newsFolder) {
  loadNewsList(0, newsFolder);
}

function loadNewsList(page, newsFolder) {
  var url = '/news-list-with-pager.aspx?news=' + newsFolder;
  if (page > 0) url += '&page=' + page;
  $('#ArticleIndex2').html('<div class="loadingPage">&nbsp;</div>').load(url);
}

//---------------------
function initBlogsPager(blogFolder) {
  loadBlogsList(0, blogFolder);
}

function loadBlogsList(page, blogFolder) {
  var url = '/blog-list-with-pager.aspx?blog=' + blogFolder;
  var param = '';
  if (page > 0) param += '&page=' + page;
  
  param += '&filterby=' + $.URLEncode($.query.get("filterby"));
  
  $('#ArticleIndex1').html('<div class="loadingPage">&nbsp;</div>').load(url + param);
}


//---------------------
function initCaseStudyPager(caseStudyFolder) {
  loadCaseStudyList(0, caseStudyFolder);
}

function loadCaseStudyList(page, caseStudyFolder) {
  var url = '/case-studies-with-pager.aspx?case=' + caseStudyFolder;
  if (page > 0) url += '&page=' + page;
  
  $('#CaseStudiesList').html('<div class="loadingPage">&nbsp;</div>').load(url);
}
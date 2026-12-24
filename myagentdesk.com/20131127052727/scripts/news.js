
function getNews(elem,category) 
{
	var req = new AjaxRequest();
	req.onError = errorHandler;
	req.url = "servlet/lookup?action=getRSS&category=" + category;
	req.onSuccess = function() {
		if (req.responseXML)
		{
			var body = "";
			var news = req.responseXML.getElementsByTagName("item");
			for (var i = 0; i < news.length; i++)
			{
				body += "<div class='newsItem'>";
				var source = news.item(i).getElementsByTagName("channel");
				if (source && source.length > 0)
				{
					body += "<div class='newsSource' style='float:right;'>";
					body += "<span style='color:black;'>Source:</span> ";
					var	link = 0;
					var xml = source.item(0).getElementsByTagName("link");
					if (xml && xml.length > 0)
					{
						link = 1;
						body += "<a target=news href='" + xml.item(0).firstChild.nodeValue + "'>";
					}
					var xml = source.item(0).getElementsByTagName("title");
					if (xml && xml.length > 0)
					{
						body += xml.item(0).firstChild.nodeValue;
					}
					if (link > 0)
					{
						body += "</a>";
					}
					body += "</div>";
					body += "<br clear=all>";
					body += "<p>";
				}
				var link = 0;
				var xml = news.item(i).getElementsByTagName("link");
				if (xml && xml.length > 0)
				{
					link = 1;
					body += "<a target=news href='" + xml.item(0).firstChild.nodeValue + "'>";
				}
				var xml = news.item(i).getElementsByTagName("title");
				if (xml && xml.length > 0)
				{
					body += "<span class='newsHeadline'>" + xml.item(0).firstChild.nodeValue + "</span>";
				}
				if (link > 0)
				{
					body += "</a>";
				}
				var xml = news.item(i).getElementsByTagName("pubDate");
				if (xml && xml.length > 0)
				{
					body += "<span class='newsTime'> - " + xml.item(0).firstChild.nodeValue + "</span>";
				}
				var xml = news.item(i).getElementsByTagName("description");
				if (xml && xml.length > 0)
				{
					body += "<span class='newsStory'> " + xml.item(0).firstChild.nodeValue + "</span>";
				}
				body += "</div>";
			}
			if (i == 0)
			{
				body += "No news.";
			}
			elem.innerHTML = body;
		}
		else
		{
			alert(req.responseText);
		}
	}
	req.process();
};

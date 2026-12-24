var elCount=0;

function bindBehaviors()
{
	enableFAQExpanders();
}

function enableFAQExpanders()
{
  var blocks = getElementsByTagAndClassName('div','q_and_a_line');
  for(var i=0; i < blocks.length ; i++)
  {
    var block = blocks[i];
    var question = block.getElementsByTagName('h5')[0];
    var answer = block.getElementsByTagName('div')[0];
    question.innerHTML = "<a href=\"#\">" + question.innerHTML + "</a>";
    var href = question.getElementsByTagName('a')[0];
    href.answer = answer;
    href.onclick=function(){
			if (this.answer.style.display=='none')
			{

				var questions = getElementsByTagAndClassName('div','q_and_a_line');
				for(var j=0; j < questions.length ; j++)
				{
					var answr = questions[j].getElementsByTagName('div')[0];
					answr.style.display='none';
				}

				Effect.Appear(this.answer);

			}
			else
			{
				Effect.Fade(this.answer);

			}
			return false;      
    };
    answer.style.display='none';
  }
}

function x()
{
	var dts = document.getElementsByTagName('DT');

	for(i=0; i < dts.length; i++)
	{
		var dt=dts[i];
		if(dt.className.indexOf('question') > -1)
		{
			dt.innerHTML = "<a href=\"#\">" + dt.innerHTML + "</a>";
			var href = dt.getElementsByTagName('a')[0];
			href.onclick = function(){
				var next = this.parentNode;
				while (next && next.nextSibling && next.tagName != 'DD')
				{
					next = next.nextSibling;
				}

				if (next.style.display=='none')
				{
					Effect.Appear(next.id);

				}
				else
				{
					Effect.Fade(next.id);

				}
				return false;
			};
		}
	}

	var dds = document.getElementsByTagName('DD');
	for(i=0; i < dds.length; i++)
	{
		var dd=dds[i];
		if(dd.className.indexOf('answer') > -1)
		{
			dd.style.display='none';
			if (!dd.id)
			{
				elCount++;
				dd.id="dd" + elCount;
			}
		}
	}	
}

function getElementsByTagAndClassName(tagName, className)
{
	var items = new Array();
	var elems = document.getElementsByTagName(tagName);
	for(var i = 0; i < elems.length; i++)
	{
		var elem = elems[i];
		var classNames = elem.className.split(" ");
		for (var j = 0; j < classNames.length; j++)
		{
			if(classNames[j] == className)
			{
				items.push(elem);
			}
		}
	}
	return items;
}




window.onload=bindBehaviors;
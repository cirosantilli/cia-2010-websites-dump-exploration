//DÉCLARATION DES LISTES (INDIQUER LE NOMBRE TOTAL DE PUB OU ENTETES)

var pubs2 = new Array(1);
var pubs3 = new Array(4);

//REMPLISSAGE (Ajouter les nouvelles pubs ici) ["adresse et n'importe quel nom de fichier" , "Lien URL"]

 http://www.manifdart.org/manif6/classes-de-maitres/






pubs2[0]=["images/pubs2/pub2_1.gif","http://www.manifdart.org/manif6/classes-de-maitres/"];


pubs3[0]=["images/pubs3/pub3_0.jpg","http://www.inter-lelieu.org/"];
pubs3[1]=["images/pubs3/pub3_1.jpg","http://www.esse.ca"];
pubs3[2]=["images/pubs3/pub3_2.jpg","http://www.pagede.com"];
pubs3[3]=["images/pubs3/pub3_2.gif","http://www.facebook.com/events/452440588115437/"];
pubs3[4]=["images/pubs3/pub3_3.jpg","http://www.galerietzara.com/"];

//DÉCLARATION DES VARIABLES

var totalPubs2 = pubs2.length;//             "
var totalPubs3 = pubs3.length;//             "

var compteurPub2 = 100;
var compteurPub3 = 100;

//Intervale de changement de chaque publicit&eacute; en secondes 

var secondesAttentePub2 = 8;
var secondesAttentePub3 = 12;
/////////////////////////////////////////////////////////

//CHANGEMENT ALEATOIRE DE L'ENTÊTE

//////////////////////////////////

//CHANGEMENT ALEATOIRE DE LA PUB2
function changePub2()
{
	var choix = Math.round(Math.random()*(totalPubs2)); //D&eacute;termine automatiquement un nombre al&eacute;atoire
  if(choix>=totalPubs2){choix=(totalPubs2-1);}

  document.getElementById("pub2").innerHTML="<a href='"+pubs2[choix][1]+"'><img src='"+pubs2[choix][0]+"' name=\"pub2\" border=\"solid silver 1px\" alt=\"pub2\"/></a>";	
}
//////////////////////////////////

//CHANGEMENT ALEATOIRE DE LA PUB3
function changePub3()
{
	var choix = Math.round(Math.random()*(totalPubs3)); //D&eacute;termine automatiquement un nombre al&eacute;atoire
  if(choix>=totalPubs3){choix=(totalPubs3-1);}
	document.getElementById("pub3").innerHTML="<a href='"+pubs3[choix][1]+"'><img src='"+pubs3[choix][0]+"' name=\"pub3\" border=\"solid silver 1px\" alt=\"pub3\"/></a>";
}
//////////////////////////////////

//ATTRIBUTION AUTOMATIQUE D'UNE PUB
function changePubs()
{
	
	compteurPub2++;//Ajoute 1 seconde &agrave; l'attente des images de la pub2
	compteurPub3++;//Ajoute 1 seconde &agrave; l'attente des images de la pub3
	

	if(parseInt(compteurPub2) > parseInt(secondesAttentePub2)) //Si le nombre de secondes d'attente est pass&eacute; pour la pub 2
	  {compteurPub2=0;changePub2();} //Reprend l'attente &agrave; 0
	if(parseInt(compteurPub3) > parseInt(secondesAttentePub3)) //Si le nombre de secondes d'attente est pass&eacute; pour la pub 3
	  {compteurPub3=0;changePub3();} //Reprend l'attente &agrave; 0
  
	//document.getElementById("compteur").innerHTML= " " + compteurPub2 + " " + compteurPub3;
	setTimeout("changePubs()",1000); //R&eacute;pète la fonction &agrave; chaque seconde
}
//////////////////////////////////
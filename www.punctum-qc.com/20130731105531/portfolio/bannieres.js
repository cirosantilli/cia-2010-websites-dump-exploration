//D&Eacute;CLARATION DES LISTES (INDIQUER LE NOMBRE TOTAL DE PUB OU ENTETES)
var entetes = new Array(1);
var pubs2 = new Array(4);
var pubs3 = new Array(4);

//REMPLISSAGE (Ajouter les nouvelles pubs ici) ["adresse et n'importe quel nom de fichier" , "Lien URL"]
entetes[0]=["../images/pubs1/pub1_1.jpg","http://www.espace-sculpture.com/fr"];



pubs2[0]=["../images/pubs2/pub2_2.jpg","http://www.beauxartsdesameriques.com"];
pubs2[1]=["../images/pubs2/pub2_3.gif","http://www.oeildepoisson.com/_atelier/_atelier.htm"];
pubs2[2]=["../images/pubs2/pub2_1.jpg","http://www.biennaledulin.ca"];
pubs2[3]=["../images/pubs2/pub2_1.gif","http://www.avatarquebec.org"];

pubs3[0]=["../images/pubs3/pub3_0.jpg","http://www.inter-lelieu.org/"];
pubs3[1]=["../images/pubs3/pub3_5.jpg","http://www.librairieformats.org/"];
pubs3[2]=["../images/pubs3/pub3_1.gif","http://www.mfbblettrage.com"];
pubs3[3]=["../images/pubs3/pub3_4.jpg","http://www.esse.ca"];



//D&Eacute;CLARATION DES VARIABLES
var totalEntetes = entetes.length;//Calcul automatique du nombre de pubs totales
var totalPubs2 = pubs2.length;//             "
var totalPubs3 = pubs3.length;//             "
var compteurEntete = 100;
var compteurPub2 = 100;
var compteurPub3 = 100;

//Intervale de changement de chaque publicit&eacute; en secondes 
var secondesAttenteEntete = 10;
var secondesAttentePub2 = 16;
var secondesAttentePub3 = 15;
/////////////////////////////////////////////////////////

//CHANGEMENT ALEATOIRE DE L'ENTÊTE
function changeEntete()
{
	var choix = Math.round(Math.random()*(totalEntetes)); //D&eacute;termine automatiquement un nombre al&eacute;atoire
  if(choix>=totalEntetes){choix=(totalEntetes-1);}
	document.getElementById("entete").innerHTML="<a href='"+entetes[choix][1]+"'><img src='"+entetes[choix][0]+"' name=\"entete\" border=\"solid silver 1px\" alt=\"artistes\"/></a>";

}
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
	compteurEntete++;//Ajoute 1 seconde &agrave; l'attente des images de l'ent&ecirc;te
	compteurPub2++;//Ajoute 1 seconde &agrave; l'attente des images de la pub2
	compteurPub3++;//Ajoute 1 seconde &agrave; l'attente des images de la pub3
	
	if(parseInt(compteurEntete) > parseInt(secondesAttenteEntete)) //Si le nombre de secondes d'attente est pass&eacute; pour l'ent&ecirc;te
	  {compteurEntete=0;changeEntete();} //Reprend l'attente &agrave; 0
	if(parseInt(compteurPub2) > parseInt(secondesAttentePub2)) //Si le nombre de secondes d'attente est pass&eacute; pour la pub 2
	  {compteurPub2=0;changePub2();} //Reprend l'attente &agrave; 0
	if(parseInt(compteurPub3) > parseInt(secondesAttentePub3)) //Si le nombre de secondes d'attente est pass&eacute; pour la pub 3
	  {compteurPub3=0;changePub3();} //Reprend l'attente &agrave; 0
  
	//document.getElementById("compteur").innerHTML= " " + compteurEntete + " " + compteurPub2 + " " + compteurPub3;
	setTimeout("changePubs()",1000); //R&eacute;p&egrave;te la fonction &agrave; chaque seconde
}
//////////////////////////////////
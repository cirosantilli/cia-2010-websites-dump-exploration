
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
         "http://www.w3.org/TR/2000/REC-xhtml1/DTD/xhtml1-strict.dtd">
<html>
<head>
  <meta http-equiv="content-type" content="text/html; charset=windows-1250" />
  <meta http-equiv="content-language" content="cs" />
  <meta name="robots" content="all,follow" /> 
  <meta name="keywords" content="big tits, prsa, velká prsa" />
  <meta name="description" content="Big Tits Klub CZ - klub příznivců vnadných žen, velká prsa" />

  <title>Big Tits Klub CZ - registrace nového člena</title>
  
  <link rel="stylesheet" media="screen" type="text/css" title="" href="css/styl.css" />
  <link rel="shortcut icon" href="favicon.gif" type="image/gif" />
  
  <script type="text/javascript" src="javascript/overlib.js"></script>  
</head>
<body>
  <div id="overDiv" style="position:absolute; visibility:hidden; z-index:1000;"></div>

<script language="JavaScript" type="text/javascript">
<!--
function overForm() {
 	chyba = 0;
 	
 	// overeni delky login
  if (document.form.login.value.length < 3) {
	  window.alert ("Login musí mít minimální délku 3 znaky.");
	  chyba = 1;
	}
	
	// overeni delky hesla
	if ((document.form.heslo1.value.length < 5) && (chyba == 0)) {
		window.alert ("Délka hesla musí být minimálně 5 znaků.");
		chyba = 1;
	}
	
	// overeni shodnosti hesel
	if ((document.form.heslo1.value != document.form.heslo2.value) && (chyba == 0)) {
		window.alert ("Byla zadána různá hesla.");
		chyba = 1;
	}	
	
	// overeni toho, že login neni stejný jako heslo
	if ((document.form.login.value == document.form.heslo2.value) && (chyba == 0)) {
		window.alert ("Heslo musí být různé než login.");
		chyba = 1;
	}
  
	// bezpecnostni kod
	if ((document.form.kod.value != 10) && (chyba == 0)) {
		window.alert ("Chybně zadaný bezpečnostní kód klubu ve formuláři \n(nutná ochrana proti webovým robotům).");
		chyba = 1;	
	}  		
	
	// overeni odsouhlaseni 
	if ((document.form.souhlas.checked == 0) && (chyba == 0)) {
		window.alert ("Musíte odsouhlasit pravidla klubu.");
		chyba = 1;	
	}
	
	if (chyba == 0) return true;
	else return false;
}
//-->
</script>

  <table id="main1">
  <tr>
    <td>
      <form action="registrace.php?odeslano=1" method="post" name="form" onsubmit="return overForm();"> 
      <table>
        <tr>
          <td id="lmenu">
          <img src="images/logo1.jpg" alt="Milena Velba" height="420" width="211" style="margin-left: 15px;" />
          </td>
          <td id="obsah">
                      <br />
          <h1>Registrace nového člena</h1>
          <p>
          Pro úspěšnou registraci je potřeba vyplnit několik údajů. Ty povinné jsou označeny hvězdičkou. 
          Veškeré vámi zadané údaje jsou brány jako důvěrné a nebudou poskytnuty třetím osobám. Registraci
          lze kdykoliv zrušit.
          </p>
          
          <p id="oznameni">
          Klub je určen pro všechny, kteří dokáží ocenit snahu jiných členů a jsou též ochotni samo něco přinést. Pokud se chcete registrovat jenom proto, aby jste se do klubu tzv. dostali a přitom nejste ochotni nic přinést, pak marníte registrací svůj čas. Tento klub není warez fórum.
          </p>
          
          
          <table>
            <tr>
              <td width="120"><strong>Login:*</strong></td>
              <td><input type="text" name="login" />
              <img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte uživatelské jméno, které budete zadávat při přihlašování do klubu. Pod tímto jménem vás též všichni v klubu uvidí. Uživatelské jméno volte bez diakritiky.');" onmouseout="return nd();" /></td>
            </tr>
            <tr>
              <td><strong>Heslo:*</strong></td>
              <td><input type="password" name="heslo1" />
              <img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte heslo, kterým bude váš účet chráněn. Nezadávejte, prosím, snadno uhádnutelná hesla. Chráníte tak především sám(a) sebe.');" onmouseout="return nd();" /></td>
            </tr>
            <tr>
              <td><strong>Znovu heslo:*</strong></td>
              <td><input type="password" name="heslo2" />
              <img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte opět stejné heslo. Opětovným zadáním stejného hesla zajistíte, že jste v předchozím zadáním neudělali chybu.');" onmouseout="return nd();" /></td>
            </tr>                       
          </table>
          
          <p>Do následujícího pole prosím zadejte číselně hodnotu "deset". Toto je nutná ochrana proti webovým robotům.</p>
          
          <table>
            <tr>
              <td width="120"><strong>Bezp. kód:*</strong></td>
              <td><input type="text" name="kod" />
              <img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zadejte číslo, které je uvedeno v předchozím odstavci.');" onmouseout="return nd();" /></td>
            </tr>                       
          </table>          
          
          <hr />
          
          <p>
          Následující údaje nejsou povinné. Pokud se je rozhodněte vyplnit (můžete vyplnit jen některé), máte
          možnost zvolit, zda-li je chcete zveřejnit pro všechny či je poskytnout jen svým přátelům tj. lidem, které
          označíte jako důvěryhodné. Údaje lze kdykoliv změnit či doplnit. Doporučeno je vyplnit e-mailovou adresu pro 
          případ zapomenutí hesla.
          </p>
          
          <table>
          <tr>
            <td width="120"><strong>Jméno:</strong></td>
            <td><input type="text" name="jmeno" /><img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte vaše jméno (např. Pavel). Vyplnění tohoto údaje není povinné. Pokud se rozhodnete jej vyplnit, můžete níže zvolit, zda-li tento údaj poskytnete všem nebo jen osobám, kterým důvěřujete.');" onmouseout="return nd();" /></td>
          </tr>
          <tr>
            <td><strong>Příjmení:</strong></td>
            <td><input type="text" name="prijmeni" /><img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte vaše příjmení (např. Novák). Vyplnění tohoto údaje není povinné. Pokud se rozhodnete jej vyplnit, můžete níže zvolit, zda-li tento údaj poskytnete všem nebo jen osobám, kterým důvěřujete.');" onmouseout="return nd();" /></td>
          </tr>
          <tr>
            <td><strong>E-mail:</strong></td>
            <td><input type="text" name="email" /><img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte vaši e-mailovou adresu. Vyplnění tohoto údaje není povinné. Pokud se rozhodnete jej vyplnit, můžete níže zvolit, zda-li tento údaj poskytnete všem nebo jen osobám, kterým důvěřujete.');" onmouseout="return nd();" /></td>
          </tr>
          <tr>
            <td><strong>ICQ UIN:</strong></td>
            <td><input type="text" name="icq" /><img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde zadejte vaše ICQ číslo (pokud tento komunikační program používáte). Vyplnění tohoto údaje není povinné. Pokud se rozhodnete jej vyplnit, můžete níže zvolit, zda-li tento údaj poskytnete všem nebo jen osobám, kterým důvěřujete.');" onmouseout="return nd();" /></td>
          </tr>          
          </table>        

          <p>
          <strong>Uvedené údaje poskytnout:</strong>
          <input type="radio" name="volba" value="pratelum" checked="checked" /> pouze přátelům
          <input type="radio" name="volba" value="vsem" /> všem
          <img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde volíte, zda-li chcete výše uvedené údaje (jméno, příjmení, e-mail a icq) poskytnou všem či jen přátelům tj. lidem, kterým to dovolíte.');" onmouseout="return nd();" />
          </p>          
          
          <hr />

          <p>  
          Následující informace si o vás bude moci zobrazit každý člen klubu.
          </p>
            
          <p>
          <strong>Detailní informace:</strong><img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde se můžete libovolně rozepsat. Více informací o sobě, co sháníte apod. Tento údaj není povinný.');" onmouseout="return nd();" /><br />
          <textarea name="popis" class="area"></textarea>
          </p>
          
          <hr />
          
          <p>
          Následuje odsouhlasení pravidel klubu. Registrací souhlasíte s tím, že je budete v klubu dodržovat.
          </p>
          
          <p>
          <strong>Pravidla klubu: *</strong><img src="images/help.png" height="16" width="16" class="help" onmouseover="return overlib('Zde si pečlivě přečtěte pravidla klubu. Jejich odsouhlasení níže je nutné pro členství v klubu.');" onmouseout="return nd();" /><br />
          <textarea class="area" readonly="readonly">
1. Stejně jako jinde na webu, tak i zde platí obecná pravidla slušného chování. Vzájemné napadání členů, vulgarismy, nadávky apod. nejsou přípustné. 
2. V klubu platí přísný zákaz spamu a jakékoliv komerční činnosti (pálení CD za úplatu apod.). Toto si řešte na warez fórech a nikoliv zde.
3. V klubu platí zákaz jakýchkoliv lolitas či dětské pornografie. Uvědomte si, že poskytneme Policii ČR maximum informací k vašemu dopadení.
4. V klubu platí zákaz příspěvků s tématikou hesel na XXX stránky. Tento klub se od nich distancuje, protože se nejedná o legální činnost. Toto si řešte zásadně mimo klub nebo na passfórech.
5. Členové klubu nesou jako jinde odpovědnost za své příspěvky. Ty musí být v souladu s právním řádem České republiky.
6. Správci si vyhrazují právo znepřístupnit klub lidem, kteří vědomě porušují jeho pravidla.
7. Klub je určen aktivním členům tj. těm, kteří nejen berou, ale sami též něco poskytují. Možností, jak být aktivní, je celá řada a výmluvy typu "mám pomalé připojení" proto nejsou akceptovatelné. Neaktivním členům může být zrušeno členství.
8. Členství v klubu může být bez varování zrušeno těm, kteří porušují jeho pravidla. 
9. Pravidla nejsou finální a mohou se kdykoliv změnit.</textarea>
          <input type="checkbox" name="souhlas" />Souhlasím s pravidly klubu a budu se podle nich řídit
          </p>
          
          
          <hr />
          <input type="submit" value="Registrovat" />          
                    
        <br />  <br />
          </td>
        </tr>
      </table>
      </form>
    </td>
  </tr>
  </table>

</body>
</html>

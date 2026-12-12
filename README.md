# Docházka | Jeden systém pro plán směn i podklady pro mzdy

**Týmový kalendář jsem rozšířila o osobní evidenci času a výkazy, které několik měsíců sloužily jako podklady pro zpracování mezd.** Propojila jsem plán směn s osobním portálem zaměstnance a exportem do Excelu. Samotné mzdy se zpracovávaly mimo aplikaci.

Na začátku potřeboval tým vědět, kdo bude v práci. Pro mzdové podklady už bylo důležité, kolik hodin člověk odpracoval. Navrhla jsem pravidla pro překryvy záznamů, různé úvazky a přístup k opravám. Vývoj jsem vedla s pomocí AI v Macaly.

**Hana Dočekalová · návrh procesu, funkční pravidla a vedení vývoje**

[Případová studie v PDF](Dochazka_studie.pdf) · [HTML ke stažení](Dochazka.html) · [Ukázkový Excel](ukazky/Dochazka-A01.xlsx) · [Rozhodnutí a scénáře](Pripadova-studie.md)

[Ukázka hlášení chyby a podmínky převzetí](https://github.com/DockyH/DockyH/blob/main/pripady/hlaseni.md)

## Jedna směna ve dvou evidencích

Při kontrole červnového výkazu jsem upozornila na chybějící ošetřování člena rodiny (OČR). V nové samostatné ukázce pracuji s fiktivním květnovým příkladem. Sporný součet nesmí sám rozhodnout, kterou část záznamu odstranit.

[![Rozpor v záznamu. V šestihodinové směně je zapsáno šest hodin OČR a dvě hodiny práce. Export čeká na ověření.](ukazky/01-soubeh.png)](ukazky/01-soubeh.png)

[Po potvrzení délky OČR zůstává v měsíci 110 hodin práce a 4 hodiny OČR](ukazky/02-potvrzeni.png)

**Vyzkoušejte si to.** GitHub zobrazí zdrojový soubor. Stáhněte [Dochazka.html](Dochazka.html) přes tlačítko **Download raw file** na GitHubu a otevřete soubor v prohlížeči. V rozbaleném balíčku stačí soubor otevřít. Funguje offline, bez instalace a přihlášení.

1. V případu **Souběh s OČR** je výstup zablokovaný. V roli editora potvrďte doložené 4 h OČR. Plán zůstane 114 hodin, vykázaný čas se změní ze 116 na 114.
2. Stáhněte Excel a porovnejte 12. květen s listem Přehled. Dvě hodiny práce se neztratily.
3. Přepněte na **Půlden volna** a zvolte pohled zaměstnance. Zaměstnanec dovolenou přidat nemůže. Změňte pohled na editora a zkuste volno přidat a zase odebrat.
4. V situaci **Hodiny navíc** vynechte sobotu. Páteční dvě hodiny nad plán zůstanou. Porovnejte oba součty. Po odebrání soboty klesne vykázaný čas ze 157 na 154 hodin.

## Co jsem řešila v provozu

| Otázka | Moje rozhodnutí |
|---|---|
| Kdo bude na směně? | Společný měsíční a týdenní pohled, oddělení, rozlišení víkendů a svátků, zadání více dnů najednou. |
| Co potřebuje vidět zaměstnanec? | Vlastní záznamy, zbývající čas do fondu a možnost opravit zápis. Fond zohledňuje úvazky 8, 6 a 4 h. |
| Co musí být pod kontrolou? | Zadávání dovolené vyhrazené oprávněným rolím, ověření v obou pohledech a kontrola zůstatku po opravě. |
| Co má říct výkaz? | Kolik hodin člověk pracoval, kolik pokryly jednotlivé absence a kolik práce navíc připadlo na běžné dny a víkendy či svátky. |

## Původní řešení a dnešní ukázka

**Interní aplikace** vznikala v Macaly. Dochované zdroje dokládají Next.js, React, TypeScript, Convex a export do Excelu přes knihovnu xlsx. Týmový kalendář a osobní portál měly odlišné účely. Starší samostatná HTML evidence je jiný projekt.

**Toto portfolio** obsahuje nově vytvořenou demonstraci se čtyřmi fiktivními případy. Rozhraní, potvrzování sporného zápisu i kontrola obou listů vznikly pro ukázku. Přepínač rolí předvádí chování rozhraní. Veřejná sada neobsahuje originální zdrojový kód, data pracovníků, firemní přílohy ani připojení k původnímu systému.

Kód nové ukázky je v HTML. [Kontrolní scénáře](overeni/README.md) lze spustit přímo v Node.js. Licence vložených písem jsou v [Pisma.txt](Pisma.txt). Číselné příklady ilustrují rozhodování při kontrole docházky. Nepočítají zákonné nároky.

---

[Katalog projektů](https://github.com/DockyH/DockyH/blob/main/katalog.md) · [Hana Dočekalová](https://github.com/DockyH) · [Kontakt](mailto:h.docekalova@docky.cz)

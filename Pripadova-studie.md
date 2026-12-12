# Když je absence v kalendáři, má být dohledatelná i ve výkazu

Hana Dočekalová · AmiHaTech · Případová studie interního systému Docházka

## Nejdřív jsme potřebovali vědět, kdo bude v práci

Původní zadání bylo jednoduché. Celý tým potřeboval vidět, kdo má dovolenou, kdo je u lékaře a jak podle toho naplánovat obsazení směn. Když jsem první verzi zkoušela, pole pro zápis se překrývala. Na telefonu se řádky rozcházely s daty. U kalendáře je to zásadní problém. Stačí o jeden sloupec posunuté políčko a člověk může zadat správnou absenci ke špatnému dni.

Chtěla jsem proto zarovnat zápisy pod správné datum, odlišit svátky od víkendů a umožnit úpravu více dnů najednou. Později přibylo členění podle oddělení. Stejný výběr jsem chtěla zachovat i při exportu.

## Rozhodnutí, které změnilo zadání

Tým potřebuje vědět, že někdo odejde k lékaři. Pro výkaz ale záleží i na tom, kolik času skutečně strávil v práci. Vedle společné docházky existovala samostatná evidence času. Navrhla jsem spojit tyto dvě potřeby do jednoho systému s týmovým kalendářem a osobním portálem.

Zaměřila jsem se na dny, kdy se obě evidence překrývají. Pokud je stejná návštěva lékaře na dvou místech, přesnější údaj v hodinách může nahradit obecnou značku. Práce a lékař se naopak v jednom dni mají doplnit. Záznamy je potřeba porovnávat podle osoby, dne a významu.

## Moje odpovědnost

- Formulovala jsem pravidla a rozhodovala, které informace potřebuje tým, zaměstnanec a člověk připravující výkaz.
- Zkoušela jsem přihlášení, viditelnost ovládacích prvků a chování při opravách. Když něco chybělo, popsala jsem konkrétní situaci a očekávaný výsledek.
- Upřesnila jsem pravidla pro úvazky, svátky a zadávání dovolené. Zajímalo mě i to, zda omezení platí v obou pohledech a zda smazání záznamu vrátí hodiny.
- Vývoj jsem vedla s pomocí AI v Macaly. Vracela jsem se k výsledku, porovnávala ho s provozní potřebou a zadávala další změny.

## Co odhalil červnový výkaz

V červencové kontrole jsem upozornila na OČR, které bylo zadané v docházce, ale v červnovém exportu mi chybělo. Z dochovaných výpočtů lze na fiktivních datech ukázat jednu možnou příčinu. Měsíční součet rozlišoval den a druh záznamu. Jedna část ročního přehledu naproti tomu vynechala týmovou absenci, pokud v portálu existoval jakýkoli zápis za stejný den. Celoroční součet přitom mohl hodiny obsahovat.

Zkouška původních výpočtů na smyšleném příkladu ukázala v měsíčním listu šest hodin OČR, v odpovídajícím sloupci ročního přehledu prázdnou buňku a v ročním součtu šest hodin. Historická příčina konkrétního červnového případu ani oprava v provozu nejsou potvrzené. Pro kontrolu bych dnes vždy sečetla jednotlivé dny a porovnala je s oběma výstupy.

## Co předvádí samostatná ukázka

V [novém demu](Dochazka.html) používám květen 2026 a fiktivní příklady. Pracovních dnů je po vynechání dvou svátků 19. Čas u ostatních běžných směn je vyplněný. Změny se drží pouze v otevřené stránce.

| Situace | Vstup | Přejímací kritérium |
|---|---|---|
| A01 · OČR | Dvě hodiny práce a plánovaná šestihodinová absence v jedné šestihodinové směně | Do potvrzení zablokovat výstup. V modelu jsou doložené čtyři hodiny OČR. Po potvrzení 110 + 4 = 114 h. |
| B02 · Lékař | Celodenní značka, dvě hodiny lékaře v portálu, šest hodin práce | Přesný čas se započte jednou. Při změně na tři hodiny lékaře a pět hodin práce zůstane pokrytí stejné. |
| C03 · Kratší úvazek | Dvě hodiny práce při čtyřhodinovém plánu | V ukázce přidá editor dvě hodiny dovolené. Odebrání vrátí rozdíl i blokaci výstupu. |
| D04 · Práce navíc | Dva páteční bloky po pěti hodinách, v sobotu tři hodiny | Porovnat celý pátek s plánem osmi hodin. V součtu je 157 h včetně dvou hodin navíc v pátek a tří o víkendu. |

Původní časové výpočty pracovaly v některých částech s pevným osmihodinovým dnem a posuzovaly překročení úvazku po pracovních blocích. Nová ukázka sjednocuje výpočet v rámci dne. Používá záměrně omezené provozní příklady, ze kterých nelze odvozovat právní nárok na dovolenou, ošetřovné nebo odměnu.

## Výsledek v praxi

Výstupy původní aplikace několik měsíců sloužily jako podklady pro zpracování mezd. Za nejdůležitější zkušenost považuji, že správné číslo na konci tabulky samo o sobě nestačí. Když ho neumím vysvětlit na jednotlivém dni, potřebuji se k výpočtu vrátit.

[Zpět na přehled](README.md)

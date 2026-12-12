# Ověření ukázky

Samotné demo vyžaduje jen běžný prohlížeč. Příklady lze navíc ověřit v Node.js 22 nebo 24 bez npm. Z kořene rozbaleného projektu spusťte `node overeni/priklady.mjs`. Skript čte výpočet přímo z dodaného HTML. Ověřuje čtyři stavy a jejich alternativy, kalendář, blokaci exportu i shodu denních součtů s oběma listy. Záměrně změněný součet musí export odmítnout.

Volitelný přepínač `--xlsx` vytvoří v aktuální složce čtyři fiktivní sešity. Použijte prázdnou složku. Existující soubory nepřepisuje. V souboru A01 jsou ve sloupcích C až H na řádku 2 listu Přehled hodnoty 114, 110, 4, 114, 0, 0. Mají souhlasit s řádkem 33 listu Květen. Součet v nové ukázce je společný oběma listům.

## Prohlížeč

- V obou pohledech přepněte mezi případy. Volba případu zachová již provedené změny do použití tlačítka Začít znovu.
- U A01 před potvrzením a C03 před přidáním dovolené musí být export neaktivní. U C03 zaměstnanec nesmí dovolenou zadat. Editor ji může přidat a zase odebrat.
- U D04 odstraňte sobotu a porovnejte výkaz. Celkový čas se změní ze 157 na 154 hodin. Navíc v pátek zůstanou 2 hodiny.
- Zkontrolujte čitelnost na telefonu. Po obnovení stránky se musí vrátit výchozí data.

Při přípravě byly ověřeny místní výpočty v Node.js 24, změny stavů ve vykreslené stránce a čitelnost čtyř nově vytvořených souborů XLSX nezávislou knihovnou openpyxl. Nejde o zkoušku původního serveru ani o certifikaci pro konkrétní verzi kancelářského programu.

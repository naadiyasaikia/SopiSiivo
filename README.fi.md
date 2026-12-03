SopiSiivo

Vuorosuunnittelunäkymä pienelle siivousyritykselle. Siitä näkee, kuka siivoaa missä ja milloin. Kun siivooja sairastuu, sovellus etsii hänelle sopivan sijaisen ja kertoo, miksi muut työntekijät eivät voi ottaa vuoroa.

Demo: https://naadiyasaikia.github.io/SopiSiivo/
Demotunnukset: käyttäjätunnus - admin / salasana - admin

Englanniksi / In English: README.md

Ongelma

Kun siivooja on poissa, esihenkilön täytyy löytää vuoroon nopeasti joku toinen. Sijaisen pitää:

olla töissä kyseisenä päivänä ja kellonaikana
osata työn vaatimat taidot (esimerkiksi syväsiivous)
olla vapaana, eli hänellä ei saa olla päällekkäistä vuoroa
olla itse paikalla, eli hän ei saa olla merkitty poissaolevaksi

Jos sopivia on useita, paras valinta on se, jonka taidot vastaavat työtä parhaiten. Asiakas on yleensä myös tyytyväisempi, jos paikalle tulee tuttu siivooja, joka on käynyt siellä ennenkin.

SopiSiivo hoitaa tämän kolmessa vaiheessa: ilmoita poissaolo → etsi sijainen → määrää vuoro.

Kaikki nimet, asiakkaat ja vuorot ovat kuvitteellista esimerkkidataa. Demossa ei ole taustapalvelinta eikä yhteyksiä oikeisiin järjestelmiin.

Käynnistys

Ei asennettavia riippuvuuksia eikä build-vaihetta. Sovellus on tehty pelkällä HTML:llä, CSS:llä ja JavaScriptillä.

Kloonaa tai lataa repositorio.
Avaa index.html selaimessa.
Kirjaudu tunnuksilla admin / admin.

Voit myös käyttää yllä olevaa demolinkkiä.

Ominaisuudet

Käyttöliittymä on englanniksi, joten painikkeiden nimet on kirjoitettu alla alkuperäisessä muodossaan.

Kalenteri, jossa on päivä-, viikko-, kuukausi- ja vuosinäkymä sekä edellinen/seuraava-siirtymät. Kun vuosinäkymässä klikkaa päivää, se avautuu päivänäkymään.
Poissaolon ilmoittaminen ("Report absence") millä tahansa vuorolla. Kaikki saman työntekijän sen päivän vuorot merkitään sijaista tarvitseviksi (punainen).
Sijaisen etsiminen ("Find replacement") avaa ikkunan, jossa on kaksi listaa:
Sopivat sijaiset paremmuusjärjestyksessä, ja jokaisella on "Assign"-painike
Poissuljetut, joista jokaisen kohdalla näkyy syy
Vuoron määrääminen ("Assign") siirtää vuoron uudelle siivoojalle ja merkitsee sen katetuksi (sininen). Vuorossa näkyy myös, kenen sijaisena hän on.
Suodattimet: "Needs cover only" näyttää vain ne vuorot, joihin tarvitaan vielä tekijä. Kun klikkaa työntekijän avatarta, näkyviin jäävät vain hänen vuoronsa. Uusi klikkaus poistaa suodatuksen.
Suunnitteluratkaisut

Ehdottomat säännöt ensin, järjestys sitten. Työntekijää, joka ei täytä jotakin ehdotonta sääntöä, ei koskaan ehdoteta. Ehdottomat säännöt ovat:

Työaika (työpäivät ja kellonajat)
Ei merkitty poissaolevaksi
Kaikki vaaditut taidot
Ei päällekkäistä vuoroa

Kaikki neljä sääntöä täyttävät työntekijät järjestetään seuraavasti:

Taitojen vastaavuus. Työntekijän taitotasojen (1–3) summa vaadituissa taidoissa.
Asiakkaan tuttuus. Onko työntekijä siivonnut tälle asiakkaalle aiemmin. Vain tätä vuoroa aiemmat vuorot lasketaan.

Taidot tulevat ensin, koska työn laatu on tärkeintä. Tuttuus ratkaisee tasatilanteet.

Poissulkemisen syyt näytetään. Sopimattomia työntekijöitä ei piiloteta hiljaa. Sen sijaan ikkuna näyttää jokaisen syyn (esim. "Not working these days/hours · Missing skill: deep-clean"). Näin esihenkilö voi luottaa ehdotukseen ja näkee heti, olisiko poikkeus järkevä.

Poissaolo koskee koko päivää. Jos joku on sairas, hän tuskin pääsee iltapäivänkään vuoroonsa. Kaikki hänen sen päivän vuoronsa merkitään kerralla, jotta mikään ei jää huomaamatta.

Pelkkä JavaScript ilman sovelluskehystä. Sovellus on pieni, ja pelkällä JavaScriptillä se on helppo lukea ja ajaa missä tahansa ilman asennuksia.
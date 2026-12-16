# Päiväbudjetti ennen palkkapäivää

Paljonko tilillä olevasta rahasta voi käyttää päivässä, kun laskut ja pieni vararahasto otetaan ensin huomioon?

**Laske päiväbudjettisi selaimessa**

[rovnybudget.com/kuukausibudjetti](https://rovnybudget.com/kuukausibudjetti?lang=fi#paivabudjetti)

Voit myös kokeilla alla olevaa JavaScript-esimerkkiä omalla koneellasi. Esimerkki toimii ilman verkkoyhteyttä eikä tarvitse ulkoisia kirjastoja.

## Esimerkki

Tilillä on 480 €, laskuja on vielä maksamatta 150 € ja varalle jätetään 50 €. Käyttöön jää 280 €. Jos palkkapäivään on 14 päivää, päiväbudjetti on **20 €**. Laske mukaan tämä päivä mutta jätä palkkapäivä pois.

Syötä kaikki rahamäärät kokonaisina sentteinä. Älä vähennä laskuja, jotka on jo maksettu tililtä.

```js
import { paivabudjetti } from './paivabudjetti.mjs';

console.log(paivabudjetti(48000, 15000, 5000, 14));
// { kayttovara: 28000, paivassa: 2000, jaannos: 0, vajaus: 0 }
```

## Miksi senttejä jää yli?

Jos jaat 10 € kolmelle päivälle, voit käyttää 3,33 € päivässä. Yksi sentti jää jakamatta. Funktio palauttaa tämän sentin kentässä `jaannos`, jotta päiväsumma ei ylitä käyttövaraa. Jos laskuihin ja varaukseen ei ole tarpeeksi rahaa, päiväbudjetti on nolla ja `vajaus` kertoo puuttuvan summan.

## Testit

Tallenna molemmat .mjs-tiedostot samaan kansioon. Suorita testit kyseisessä kansiossa Node.js:llä (versio 20 tai uudempi).

```sh
node --test paivabudjetti.test.mjs
```

Testit kattavat muun muassa negatiivisen saldon, yhden päivän, virheelliset syötteet sekä jakojäännöksen 1–31 päivän jaksoilla.

## Tekijä

[Rovny Budget](https://rovnybudget.com/) kehittää arjen budjettilaskureita Suomessa. Tämä on itsenäinen laskentaesimerkki. Se ei sisällä verkkosivuston lähdekoodia eikä maksullisia taulukoita.

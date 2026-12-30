# pierupojat.fi

Tämä repo pitää domainin pierupojat.fi. Siksi kaikki tämän tilin GitHub Pages -sivut, joilla ei ole omaa domainia, näkyvät sen alla: `pierupojat.fi/<repon nimi>/`. Uusi peli tulee mukaan itsestään, kun sen repossa laitetaan Pages päälle.

- `index.html` ohjaa osoitteen pierupojat.fi [Pelihalliin](https://github.com/kajoster/Pelihalli).
- `404.html` näkyy, kun osoitetta ei ole, ja korjaa pelien nimien isot ja pienet kirjaimet. Lisää uuden pelin nimi sen listaan.
- `sw.js` siivoaa selaimista Pelihallin vanhan service workerin. Sitä ei saa poistaa.
- `tilastot.js` laskee nimettömästi, mitä pelejä pelataan, kuinka kauan ja miten. Hallin ja pelien sivut lataavat sen. GoatCounter-tilin nimi laitetaan sen alkuun kohtaan `TILI`. Uusi peli: lisää sen sivulle `<script>if (location.hostname === 'pierupojat.fi') import('/tilastot.js').catch(() => {});</script>` ja nimi listaan `NIMET`.
- `CNAME` tulee tänne GitHubin asetuksista (Settings, Pages, Custom domain). Pelien repoihin ei laiteta omaa domainia.

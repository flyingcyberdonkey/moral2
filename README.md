# Zwischen uns

Eine kleine, browserbasierte Gesprächsspiel-Demo für zwei Personen. Sie enthält einen Werte-Check mit Vergleich der Antworten, das abwechselnde Ratespiel „Wie gut kennst du mich?“ und den Eigen- & Fremdbild-Check.

Beim Eigen- & Fremdbild-Check schätzt sich die ausgewählte Person zuerst anhand von 30 Aussagen zu Beziehungsmustern selbst ein. Danach schätzt die andere Person dieselben Aussagen über sie ein. In Delta Chat kann jeweils nur das passende Konto antworten: die Person im Mittelpunkt beim Selbstbild, die andere Person beim Fremdbild. Anschließend lässt sich die zweite Person im Mittelpunkt auswählen und der Ablauf wiederholen. Die Auswertung zeigt Übereinstimmungen und Unterschiede; gleiche Antworten zählen unabhängig davon als Übereinstimmung, ob sie positiv oder negativ sind. „Kann ich nicht einschätzen“ wird dabei nicht als Abweichung gewertet. Das Spiel ist kein Diagnose- oder Persönlichkeitstest und vergibt keine psychologischen Etiketten.

Mit „Eigen- & Fremdbild zurücksetzen“ lassen sich die Antworten und Ergebnisse beider Personen löschen und die Durchgänge neu beginnen. In Delta Chat wird das Zurücksetzen mit der anderen Person geteilt.

## Delta Chat

Teile `zwischen-uns.xdc` in einem Gruppenchat. Als Webxdc-App synchronisiert sie Werte-Antworten, Eigen-/Fremdbild-Einschätzungen sowie Quiz-Spielphasen über Delta Chat. Abschließende Ergebnisse werden automatisch gepostet. Die Quiz-Selbstantwort bleibt auf dem Gerät der antwortenden Person, bis der Tipp abgegeben und die Antwort aufgelöst wird.

## Lokal testen

Öffne `index.html` in einem aktuellen Browser. Ohne Delta Chat funktioniert die App als lokale Demo; Werte- und Eigen-/Fremdbild-Antworten bleiben lokal im Browser gespeichert und werden nicht zwischen Geräten geteilt.

## XDC-Paket bauen

Lokal kann das Paket mit folgendem Befehl gebaut werden:

```sh
./scripts/build-xdc.sh
```

Die Datei liegt danach unter `dist/zwischen-uns.xdc`. Zusätzlich entsteht `dist/zwischen-uns.xdc.sha256`.

Die Woodpecker-Pipeline in `.woodpecker.yml` baut und prüft das Paket bei Pushes und Pull Requests. Bei einem Git-Tag veröffentlicht die Pipeline die XDC-Datei und die Prüfsumme als GitHub-Release. Dafür benötigt Woodpecker ein Secret namens `github_token` mit Repository-Rechten für Releases.

## Hinweis

Die Teilnehmernamen werden aus dem Delta-Chat-Profil übernommen. Das Eigen- & Fremdbild-Spiel ist kein Diagnose- oder Persönlichkeitstest und vergibt keine psychologischen Etiketten.
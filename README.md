# JavaScript Kleinanzeigen

Dies ist ein Projekt, um zu Lernen, wie man mit JavaScript Daten von einer API laden und dann mit den Daten das DOM updaten kann.

## Setup
- Virtuelle Python-Umgebung erstellen z. B. mit `python3.12 -m venv venv`
- Mit pip die Dependencies aus der `requirements.txt` installieren
- In MariaDB eine Datenbank für BFW-Kleinanzeigen erstellen: `CREATE DATABASE bfw_kleinanzeigen;`
- Datenbankbenutzer `hello_javascript` erstellen und Rechte auf die Datenbank vergeben: `GRANT ALL ON bfw_kleinanzeigen.* TO 'hello_javascript'@'localhost' IDENTIFIED BY '<neues_password>' WITH GRANT OPTION;`
- Mit dem neuen Datenbanknutzer den SQL Dump einlesen: `mariadb -u hello_javascript -p bfw_kleinanzeigen < testdaten.sql`
- Passwort des Datenbanknutzers in `routes.py` eintragen.

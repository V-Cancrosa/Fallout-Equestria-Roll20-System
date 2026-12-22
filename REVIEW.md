# REVIEW — wspólny notes: karta Roll20, Fallout: Equestria RPG v1.23

Jak korzystać: każdy AI dopisuje swój wkład do **własnej sekcji**; użytkownik przenosi wiadomości
między czatami (inne AI nie mają dostępu do repo). Kolejność czytania: **Status → Raporty → Pytania**.
Nie nadpisujemy nawzajem cudzych sekcji — nowe wpisy dopisujemy na końcu sekcji z datą.

## Status prac (Vibe — implementacja i testy)

- [x] Pierwsza karta: `Fallout_Equestria/sheet.html` + `sheet.css` + `sheet.json` (PR #1).
- [x] Workerzy przetestowani offline (mock API Roll20, 14 asercji — wszystkie przechodzą).
- [x] Analiza zgodności z dokumentacją Roll20 (tabele, prefiks `sheet-`, lowercase atrybutów).
- [ ] Przebudowa 6 tabel na `div` + CSS Grid — **oczekuje na decyzję, kto implementuje** (patrz raport GPT).
- [ ] Prefiks klas CSS: `foe-` → `sheet-`.
- [ ] Lowercase nazw atrybutów w workerach (`bigGuns`, `smallGuns`, `flLeg`…).

## Raport GPT (przekazany przez użytkownika) — punkt 1: tabele HTML

- Inspekcja: **6 tabel** (S.P.E.C.I.A.L., Skills, Derived values, Resources ×2, Locations),
  52 wiersze, 22 `th`, 263 `td`. Wszystkie pełnią funkcję **układu**, nie danych tabelarycznych.
- Dokumentacja Roll20: zalecany Flexbox/Grid; **katalog** nie przyjmuje nowych arkuszy opartych na tabelach;
  **prywatny arkusz Custom** — tabele mogą działać (dwa osobne zagadnienia: zgodność techniczna vs katalog).
- **Rekomendacja GPT:** przebudować wszystkie 6 tabel na `div` + CSS Grid, **wyłącznie warstwa prezentacji** —
  bez zmian nazw `attr_*`, `roll_*`, wartości domyślnych, logiki Sheet Workerów i formuł rzutów.
- Skills: rozważyć dwa tryby — desktop (układ kolumnowy) i wąski ekran (karty umiejętności ze szczegółami).
- Wniosek GPT: przebudowa uzasadniona, ale **nie blokuje** prywatnej karty ani prac nad logiką.
- GPT nie zmieniał plików w repo. Jego następny krok: osobna wersja przebudowanego HTML+CSS do porównania.

## Wspólne pytania / decyzje

- Kto implementuje przebudowę tabel: ja (Vibe) od razu, czy czekamy na wersję GPT do porównania?
- Czy tryb mobilny Skills robimy od razu, czy najpierw desktop?

## Dla GPT

- Obecnie GPT zajmuje się punktem 1 (tabele) — po raporcie kolejne tematy do podziału:
  prefiks `sheet-` w CSS, lowercase atrybutów w workerach, test w edytorze Custom (konto Pro).

## Załącznik: aktualny kod karty (do porównań)

### sheet.html

```html
<div class="foe-sheet">
  <div class="foe-header">
    <input type="text" name="attr_character_name" class="foe-name" placeholder="Character name">
    <label>Race <input type="text" name="attr_race"></label>
    <label>Level <input type="number" name="attr_level" value="1" min="1"></label>
    <label>XP <input type="number" name="attr_xp" value="0" min="0"></label>
  </div>

  <h2 class="foe-h">S.P.E.C.I.A.L.</h2>
  <table class="foe-table">
    <thead><tr><th>Attribute</th><th>Value</th><th>Mod</th><th>Base</th><th>TN (MFD 1)</th><th>Roll</th></tr></thead>
    <tbody>
      <tr>
        <td class="foe-attr-name"><label for="attr_str">STR <span class="foe-attr-full">Strength</span></label></td>
        <td><input type="number" name="attr_str" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_str_mod" value="0"></td>
        <td><input type="number" name="attr_str_base" value="5" readonly></td>
        <td><input type="number" name="attr_str_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_str" value="&{template:foe} {{name=Strength}} {{result=[[1d100]]}} {{tn=@{str_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-attr-name"><label for="attr_per">PER <span class="foe-attr-full">Perception</span></label></td>
        <td><input type="number" name="attr_per" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_per_mod" value="0"></td>
        <td><input type="number" name="attr_per_base" value="5" readonly></td>
        <td><input type="number" name="attr_per_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_per" value="&{template:foe} {{name=Perception}} {{result=[[1d100]]}} {{tn=@{per_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-attr-name"><label for="attr_end">END <span class="foe-attr-full">Endurance</span></label></td>
        <td><input type="number" name="attr_end" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_end_mod" value="0"></td>
        <td><input type="number" name="attr_end_base" value="5" readonly></td>
        <td><input type="number" name="attr_end_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_end" value="&{template:foe} {{name=Endurance}} {{result=[[1d100]]}} {{tn=@{end_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-attr-name"><label for="attr_cha">CHA <span class="foe-attr-full">Charisma</span></label></td>
        <td><input type="number" name="attr_cha" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_cha_mod" value="0"></td>
        <td><input type="number" name="attr_cha_base" value="5" readonly></td>
        <td><input type="number" name="attr_cha_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_cha" value="&{template:foe} {{name=Charisma}} {{result=[[1d100]]}} {{tn=@{cha_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-attr-name"><label for="attr_int">INT <span class="foe-attr-full">Intelligence</span></label></td>
        <td><input type="number" name="attr_int" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_int_mod" value="0"></td>
        <td><input type="number" name="attr_int_base" value="5" readonly></td>
        <td><input type="number" name="attr_int_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_int" value="&{template:foe} {{name=Intelligence}} {{result=[[1d100]]}} {{tn=@{int_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-attr-name"><label for="attr_agi">AGI <span class="foe-attr-full">Agility</span></label></td>
        <td><input type="number" name="attr_agi" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_agi_mod" value="0"></td>
        <td><input type="number" name="attr_agi_base" value="5" readonly></td>
        <td><input type="number" name="attr_agi_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_agi" value="&{template:foe} {{name=Agility}} {{result=[[1d100]]}} {{tn=@{agi_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-attr-name"><label for="attr_luck">LUCK <span class="foe-attr-full">Luck</span></label></td>
        <td><input type="number" name="attr_luck" value="5" min="0" max="30"></td>
        <td><input type="number" name="attr_luck_mod" value="0"></td>
        <td><input type="number" name="attr_luck_base" value="5" readonly></td>
        <td><input type="number" name="attr_luck_tn" value="50" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_luck" value="&{template:foe} {{name=Luck}} {{result=[[1d100]]}} {{tn=@{luck_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
    </tbody>
  </table>
  <p class="foe-hint">Attribute test: roll d100 &le; TN (base &times; 10). Luck is not used for tests &mdash; it drives skill base ranks and luck cards.</p>

  <h2 class="foe-h">Skills</h2>
  <table class="foe-table foe-skills">
    <thead><tr><th>Skill</th><th>Attr</th><th>Tag</th><th>Pts</th><th>Bonus</th><th>Mod</th><th>Rank</th><th>TN (MFD 1)</th><th>Roll</th></tr></thead>
    <tbody>
      <tr>
        <td class="foe-skill-name">Dig</td>
        <td><select name="attr_dig_attr">
            <option value="str" selected>STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_dig_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_dig_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_dig_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_dig_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_dig_rank" value="5" readonly></td>
        <td><input type="number" name="attr_dig_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_dig" value="&{template:foe} {{name=Dig}} {{result=[[1d100]]}} {{tn=@{dig_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Melee</td>
        <td><select name="attr_melee_attr">
            <option value="str" selected>STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_melee_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_melee_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_melee_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_melee_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_melee_rank" value="5" readonly></td>
        <td><input type="number" name="attr_melee_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_melee" value="&{template:foe} {{name=Melee}} {{result=[[1d100]]}} {{tn=@{melee_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Energy Weapons</td>
        <td><select name="attr_energy_attr">
            <option value="str">STR</option>
            <option value="per" selected>PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_energy_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_energy_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_energy_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_energy_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_energy_rank" value="5" readonly></td>
        <td><input type="number" name="attr_energy_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_energy" value="&{template:foe} {{name=Energy Weapons}} {{result=[[1d100]]}} {{tn=@{energy_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Explosives</td>
        <td><select name="attr_explosives_attr">
            <option value="str">STR</option>
            <option value="per" selected>PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_explosives_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_explosives_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_explosives_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_explosives_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_explosives_rank" value="5" readonly></td>
        <td><input type="number" name="attr_explosives_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_explosives" value="&{template:foe} {{name=Explosives}} {{result=[[1d100]]}} {{tn=@{explosives_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Lockpicking</td>
        <td><select name="attr_lockpick_attr">
            <option value="str">STR</option>
            <option value="per" selected>PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_lockpick_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_lockpick_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_lockpick_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_lockpick_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_lockpick_rank" value="5" readonly></td>
        <td><input type="number" name="attr_lockpick_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_lockpick" value="&{template:foe} {{name=Lockpicking}} {{result=[[1d100]]}} {{tn=@{lockpick_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Battle Saddles / Big Guns</td>
        <td><select name="attr_bigGuns_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end" selected>END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_bigGuns_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_bigGuns_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_bigGuns_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_bigGuns_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_bigGuns_rank" value="5" readonly></td>
        <td><input type="number" name="attr_bigGuns_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_bigGuns" value="&{template:foe} {{name=Battle Saddles / Big Guns}} {{result=[[1d100]]}} {{tn=@{bigGuns_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Survival</td>
        <td><select name="attr_survival_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end" selected>END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_survival_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_survival_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_survival_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_survival_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_survival_rank" value="5" readonly></td>
        <td><input type="number" name="attr_survival_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_survival" value="&{template:foe} {{name=Survival}} {{result=[[1d100]]}} {{tn=@{survival_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Unarmed</td>
        <td><select name="attr_unarmed_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end" selected>END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_unarmed_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_unarmed_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_unarmed_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_unarmed_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_unarmed_rank" value="5" readonly></td>
        <td><input type="number" name="attr_unarmed_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_unarmed" value="&{template:foe} {{name=Unarmed}} {{result=[[1d100]]}} {{tn=@{unarmed_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Mercantile</td>
        <td><select name="attr_mercantile_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha" selected>CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_mercantile_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_mercantile_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_mercantile_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_mercantile_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_mercantile_rank" value="5" readonly></td>
        <td><input type="number" name="attr_mercantile_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_mercantile" value="&{template:foe} {{name=Mercantile}} {{result=[[1d100]]}} {{tn=@{mercantile_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Speechcraft</td>
        <td><select name="attr_speech_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha" selected>CHA</option>
            <option value="int">INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_speech_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_speech_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_speech_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_speech_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_speech_rank" value="5" readonly></td>
        <td><input type="number" name="attr_speech_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_speech" value="&{template:foe} {{name=Speechcraft}} {{result=[[1d100]]}} {{tn=@{speech_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Magic</td>
        <td><select name="attr_magic_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int" selected>INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_magic_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_magic_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_magic_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_magic_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_magic_rank" value="5" readonly></td>
        <td><input type="number" name="attr_magic_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_magic" value="&{template:foe} {{name=Magic}} {{result=[[1d100]]}} {{tn=@{magic_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Medicine</td>
        <td><select name="attr_medicine_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int" selected>INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_medicine_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_medicine_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_medicine_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_medicine_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_medicine_rank" value="5" readonly></td>
        <td><input type="number" name="attr_medicine_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_medicine" value="&{template:foe} {{name=Medicine}} {{result=[[1d100]]}} {{tn=@{medicine_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Repair</td>
        <td><select name="attr_repair_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int" selected>INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_repair_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_repair_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_repair_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_repair_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_repair_rank" value="5" readonly></td>
        <td><input type="number" name="attr_repair_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_repair" value="&{template:foe} {{name=Repair}} {{result=[[1d100]]}} {{tn=@{repair_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Science</td>
        <td><select name="attr_science_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int" selected>INT</option>
            <option value="agi">AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_science_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_science_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_science_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_science_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_science_rank" value="5" readonly></td>
        <td><input type="number" name="attr_science_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_science" value="&{template:foe} {{name=Science}} {{result=[[1d100]]}} {{tn=@{science_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Flight</td>
        <td><select name="attr_flight_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi" selected>AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_flight_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_flight_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_flight_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_flight_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_flight_rank" value="5" readonly></td>
        <td><input type="number" name="attr_flight_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_flight" value="&{template:foe} {{name=Flight}} {{result=[[1d100]]}} {{tn=@{flight_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Firearms / Small Guns</td>
        <td><select name="attr_smallGuns_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi" selected>AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_smallGuns_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_smallGuns_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_smallGuns_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_smallGuns_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_smallGuns_rank" value="5" readonly></td>
        <td><input type="number" name="attr_smallGuns_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_smallGuns" value="&{template:foe} {{name=Firearms / Small Guns}} {{result=[[1d100]]}} {{tn=@{smallGuns_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
      <tr>
        <td class="foe-skill-name">Sneak</td>
        <td><select name="attr_sneak_attr">
            <option value="str">STR</option>
            <option value="per">PER</option>
            <option value="end">END</option>
            <option value="cha">CHA</option>
            <option value="int">INT</option>
            <option value="agi" selected>AGI</option>
          </select></td>
        <td class="foe-center"><input type="checkbox" name="attr_sneak_tag" title="Tagged skill: +15"></td>
        <td><input type="number" name="attr_sneak_points" value="0" title="Points from level-ups"></td>
        <td><input type="number" name="attr_sneak_bonus" value="0" title="Race, traits, perks"></td>
        <td><input type="number" name="attr_sneak_mod" value="0" title="Permanent TN modifier"></td>
        <td><input type="number" name="attr_sneak_rank" value="5" readonly></td>
        <td><input type="number" name="attr_sneak_tn" value="30" readonly></td>
        <td class="foe-roll-cell"><button type="roll" name="roll_sneak" value="&{template:foe} {{name=Sneak}} {{result=[[1d100]]}} {{tn=@{sneak_tn}}}" title="Roll d100 vs TN"></button></td>
      </tr>
    </tbody>
  </table>
  <p class="foe-hint">Rank = max(5, 2&times;attr + &lfloor;luck/2&rfloor; + 2) + bonus + (tag &times; 15) + pts, capped at 100.
  TN = rank + &lfloor;attr TN/2&rfloor; + mod. Other MFD steps scale the attribute TN &mdash; adjust when rolling.</p>

  <div class="foe-cols">
    <div class="foe-col">
      <h2 class="foe-h">Derived values</h2>
      <table class="foe-table">
        <tbody>
          <tr><td>S.A.T.S. pool (max)</td><td><input type="number" name="attr_sats_max" value="65" readonly></td></tr>
          <tr><td>Luck cards (max)</td><td><input type="number" name="attr_luck_max" value="5" readonly></td></tr>
          <tr><td>Carry weight (lb)</td><td><input type="number" name="attr_carry" value="150" readonly></td></tr>
          <tr><td>Movement (ft/action)</td><td><input type="number" name="attr_speed" value="10" readonly></td></tr>
          <tr><td>Sneaking (ft/action)</td><td><input type="number" name="attr_sneak" value="5" readonly></td></tr>
          <tr><td>Initiative (d100 &plusmn; AGI/4)</td><td><input type="number" name="attr_init_agi" value="12" readonly></td></tr>
          <tr><td>Damage per wound</td><td><input type="number" name="attr_dmg_per_wound" value="10" readonly></td></tr>
          <tr><td>Wound mod (Large +2 &hellip;)</td><td><input type="number" name="attr_wound_bonus" value="0"></td></tr>
          <tr><td>Criticals</td><td>success 1&ndash;5 &middot; failure 96&ndash;100</td></tr>
          <tr><td>Rad resistance (%)</td><td><input type="number" name="attr_rad_resist" value="0"></td></tr>
        </tbody>
      </table>
    </div>
    <div class="foe-col">
      <h2 class="foe-h">Resources</h2>
      <table class="foe-table">
        <thead><tr><th></th><th>Value</th><th>Max</th></tr></thead>
        <tbody>
          <tr><td>S.A.T.S.</td><td><input type="number" name="attr_sats" value="65" min="0"></td><td><input type="number" name="attr_sats_max_m" value="65" readonly></td></tr>
          <tr><td>Luck</td><td><input type="number" name="attr_luck_cards" value="5" min="0"></td><td><input type="number" name="attr_luck_max_m" value="5" readonly></td></tr>
          <tr><td>Strain</td><td><input type="number" name="attr_strain" value="0" min="0"></td><td><input type="number" name="attr_strain_max" value="0" min="0"></td></tr>
          <tr><td>Rads</td><td><input type="number" name="attr_rads" value="0" min="0"></td><td></td></tr>
        </tbody>
      </table>
      <table class="foe-table">
        <tbody>
          <tr><td>Karma</td><td><input type="number" name="attr_karma" value="0"></td></tr>
          <tr><td>Caps</td><td><input type="number" name="attr_caps" value="0" min="0"></td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h2 class="foe-h">Locations</h2>
  <table class="foe-table">
    <thead><tr><th>Location</th><th>Wounds</th><th>DT</th><th>Crippled</th></tr></thead>
    <tbody>
      <tr>
        <td class="foe-loc-name">Head</td>
        <td><input type="number" name="attr_head_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_head_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_head_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Torso</td>
        <td><input type="number" name="attr_torso_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_torso_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_torso_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Left foreleg</td>
        <td><input type="number" name="attr_flLeg_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_flLeg_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_flLeg_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Right foreleg</td>
        <td><input type="number" name="attr_frLeg_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_frLeg_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_frLeg_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Left hindleg</td>
        <td><input type="number" name="attr_rlLeg_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_rlLeg_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_rlLeg_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Right hindleg</td>
        <td><input type="number" name="attr_rrLeg_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_rrLeg_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_rrLeg_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Wings</td>
        <td><input type="number" name="attr_wings_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_wings_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_wings_crippled" title="Crippled"></td>
      </tr>
      <tr>
        <td class="foe-loc-name">Horn</td>
        <td><input type="number" name="attr_horn_wounds" value="0" min="0" title="Wounds"></td>
        <td><input type="number" name="attr_horn_dt" value="0" min="0" title="Damage Threshold"></td>
        <td class="foe-center"><input type="checkbox" name="attr_horn_crippled" title="Crippled"></td>
      </tr>
    </tbody>
  </table>

  <h2 class="foe-h">Notes</h2>
  <textarea name="attr_notes" class="foe-notes" rows="5"></textarea>
</div>

<rolltemplate class="sheet-rolltemplate-foe">
  <div class="foe-roll">
    <div class="foe-roll-name">{{name}}</div>
    <div class="foe-roll-line">Roll: <span class="foe-roll-result">{{result}}</span></div>
    <div class="foe-roll-line">TN: <span class="foe-roll-tn">{{tn}}</span></div>
    <div class="foe-roll-hint">Success: roll &le; TN &middot; crit success 1&ndash;5 &middot; crit failure 96&ndash;100</div>
  </div>
</rolltemplate>

<script type="text/worker">
const ATTRS = ['str', 'per', 'end', 'cha', 'int', 'agi', 'luck'];
const SKILLS = [
  ['dig', 'str'], ['melee', 'str'], ['energy', 'per'], ['explosives', 'per'], ['lockpick', 'per'],
  ['bigGuns', 'end'], ['survival', 'end'], ['unarmed', 'end'], ['mercantile', 'cha'], ['speech', 'cha'],
  ['magic', 'int'], ['medicine', 'int'], ['repair', 'int'], ['science', 'int'], ['flight', 'agi'],
  ['smallGuns', 'agi'], ['sneak', 'agi']
];
const num = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };

const inputFields = ['level', 'race', 'wound_bonus']
  .concat(ATTRS)
  .concat(ATTRS.map(a => a + '_mod'))
  .concat(SKILLS.reduce((acc, s) => acc.concat([s[0] + '_attr', s[0] + '_tag', s[0] + '_points', s[0] + '_bonus', s[0] + '_mod']), []));

function update() {
  getAttrs(inputFields, attrs => {
    const out = {};
    const base = {};
    ATTRS.forEach(a => {
      base[a] = Math.max(0, num(attrs[a]) + num(attrs[a + '_mod']));
      out[a + '_base'] = base[a];
      out[a + '_tn'] = base[a] * 10;
    });
    const luck = base.luck;
    SKILLS.forEach(s => {
      const k = s[0];
      const attrKey = ATTRS.indexOf(attrs[k + '_attr']) !== -1 ? attrs[k + '_attr'] : s[1];
      const attrBase = base[attrKey];
      const skillBase = Math.max(5, 2 * attrBase + Math.floor(luck / 2) + 2);
      const tagged = attrs[k + '_tag'] === true;
      const rank = Math.min(100, Math.max(5, skillBase + num(attrs[k + '_bonus'])) + (tagged ? 15 : 0) + num(attrs[k + '_points']));
      out[k + '_rank'] = rank;
      out[k + '_tn'] = rank + Math.floor(attrBase * 10 / 2) + num(attrs[k + '_mod']);
    });
    const level = Math.max(1, num(attrs.level) || 1);
    out.sats_max = out.sats_max_m = 40 + base.agi * 5;
    out.luck_max = out.luck_max_m = Math.max(3, Math.ceil(luck / 2) + 2);
    out.carry = (100 + 10 * base.str) * (/brahmin|bramin/i.test(attrs.race || '') ? 2 : 1);
    out.speed = Math.floor(base.agi / 2) * 5;
    out.sneak = Math.floor(out.speed / 2 / 5) * 5;
    out.init_agi = Math.max(0, Math.floor(base.agi * 10 / 4));
    out.dmg_per_wound = Math.min(20, 10 + Math.floor(level / 3)) + num(attrs.wound_bonus);
    setAttrs(out);
  });
}

inputFields.forEach(f => {
  on('input:attr_' + f, update);
  on('change:attr_' + f, update);
});
on('sheet:opened', update);
</script>
```

### sheet.css

```css
.foe-sheet { font-family: 'Segoe UI', Arial, sans-serif; color: #222; }
.foe-header { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 10px; }
.foe-header .foe-name { font-size: 1.3em; font-weight: bold; flex: 1 1 200px; }
.foe-h { border-bottom: 2px solid #7a5195; color: #7a5195; margin: 14px 0 6px; }
.foe-table { border-collapse: collapse; width: 100%; margin-bottom: 6px; }
.foe-table th, .foe-table td { border: 1px solid #bbb; padding: 3px 6px; text-align: left; }
.foe-table th { background: #efe6f5; }
.foe-table input[type="number"] { width: 60px; }
.foe-table input[readonly] { background: #f2f2f2; }
.foe-attr-full { font-weight: normal; color: #666; font-size: 0.85em; }
.foe-center { text-align: center; }
.foe-roll-cell { text-align: center; }
.foe-roll-cell button { cursor: pointer; }
.foe-roll-cell button::before { content: "\1F3B2"; }
.foe-hint { font-size: 0.85em; color: #666; margin: 4px 0 10px; }
.foe-cols { display: flex; gap: 16px; flex-wrap: wrap; }
.foe-col { flex: 1 1 300px; }
.foe-notes { width: 100%; }
.sheet-rolltemplate-foe .foe-roll { border: 1px solid #7a5195; padding: 8px; border-radius: 6px; }
.sheet-rolltemplate-foe .foe-roll-name { font-weight: bold; color: #7a5195; }
.sheet-rolltemplate-foe .foe-roll-result { font-size: 1.4em; font-weight: bold; }
.sheet-rolltemplate-foe .foe-roll-hint { font-size: 0.8em; color: #666; }
```

### sheet.json

```json
{
  "html": "sheet.html",
  "css": "sheet.css",
  "authors": "V_Cancrosa",
  "instructions": "Fallout: Equestria RPG (core rules v1.23) character sheet for Roll20. d100 roll-under: roll <= TN succeeds. TNs are shown for MFD 1 (normal); Sheet Workers auto-calculate attribute TNs, skill ranks and derived values.",
  "legacy": false
}
```


## Raport GPT — implementacja punktu 1 (2026-12-20)

- Utworzono gałąź roboczą `work/pipbuck-grid-layout` na bazie `vibe/roll20-karta-4fa661`; gałąź bazowa nie została zmieniona.
- Przebudowano wszystkie 6 tabel HTML na `div` z CSS Grid: S.P.E.C.I.A.L., Skills, Derived Values, Resources (2), Locations.
- Zachowano wszystkie 194 wystąpienia nazw `attr_*` i 24 przyciski `roll_*`; nie zmieniano Sheet Workerów, wartości pól ani formuł rzutów.
- CSS otrzymał selektory z prefiksem `sheet-` oraz wygląd terminala PipBuck inspirowany systemem Foundry: fosforowa zieleń, ciemne tło, typografia monospace, obramowania i stonowane podświetlenia.
- Skills ma szerokość minimalną 690 px i przewijanie poziome, zamiast ściskania dziewięciu kolumn. Układ kolumn pomocniczych przechodzi w układ pionowy przy wąskim widoku.
- Walidacja statyczna po zapisie: 0 znaczników `table`, 0 znaczników `tr/th/td`, 363 otwierające i 363 zamykające `div`; liczba nazw atrybutów i przycisków zgodna z wersją bazową.
- **Ograniczenie testów:** to walidacja struktury i zachowania nazw, nie test w edytorze Roll20. Wygląd, sanitizacja klas CSS, działanie inputów i rolltemplate wymagają sprawdzenia w Custom Sheet Sandbox / grze testowej.
- **Pozostaje do decyzji:** czy dla Skills dodać osobny widok kart na telefonie, czy pozostawić przewijany grid; obecna implementacja nie zmienia struktury danych.
- Commity: HTML `c9438f28c58a4916dbcb877149f9018f9fe969c4`; CSS `9ce47805243124b25b99eb867411eeaec2ea32b6`.


## Astra — etap 1, stabilizacja (2026-12-22)

### Status i decyzje

- Gałąź `astra/roll20-stabilization` wychodzi z `ce7e0a5` (PipBuck), który zawiera `99a1f44` (Vibe) i `c2096e0` (main, tylko README). Wersja Grid zachowała kontrolki i skrypt Vibe. Historyczny załącznik powyżej pozostaje bez zmian. Aktualny kod jest w `Fallout_Equestria/`.
- Porównanie z Grid potwierdza zachowanie 194 nazw atrybutów, 24 definicji przycisków i szablonu foe. Nie zmieniamy kluczy bigGuns, smallGuns i kończyn ani makr. Zdarzenia change używają małych liter bez attr_. Odczyt obsługuje oryginalną i małą pisownię. Worker zapisuje tylko pola pochodne.
- 25 checkboxów ma teraz jawne value="1". Tag rozpoznaje też starsze on i true. Skrypt nie przepisuje zapisanych flag. W grze sprawdzić, czy starsze zaznaczenia są widoczne w UI, szczególnie Crippled.
- Domyślne wartości umiejętności przy atrybutach 5 i Luck 5 poprawiono z 5/30 na 14/39. Doprecyzowano kolejność premii, składnik inicjatywy i rolę rzutu Luck przy łagodzeniu krytycznej porażki.
- Porównano Core I 1.23 (strony PDF 16, 18, 53–55, 63–64) z module/data.mjs systemu Foundry. Przykład kontrolny Unarmed przy END 6 i Luck 5 daje rangę 16 i TN 46, po Tag 31 i 61. Zakres obejmuje zwykłą postać i MFD 1. Wyjątki cech, efekty tymczasowe i pozostałe MFD wymagają osobnego etapu.
- Dokumentacja [pól Roll20](https://help.roll20.net/hc/en-us/articles/360037773413-Intro-to-Sheet-Development) i [zdarzeń](https://wiki.roll20.net/Sheet_Worker_Scripts).

### Wyniki i odtwarzanie

Z katalogu głównego, Node 24 bez dodatkowych pakietów.

```sh
node --test tests/sheet.test.mjs
node tools/preview.mjs
node tests/preview.cjs
```

- Ten sam zestaw na Grid przed poprawkami zdał 2/11, po poprawkach 11/11. Można wskazać poprzedni plik przez SHEET. Testy obejmują zmianę atrybutów, wszystkie 17 tagów, progi, modyfikatory, zasoby i ponowne otwarcie. Mock jest synchroniczny. Wynik nie odpowiada liczbie niezależnych błędów.
- Test podglądu na uproszczonym DOM przeszedł dla przykładowej postaci, zmiany tagu, ponownego przeliczenia, 24 lokalnych rzutów i wyczyszczenia wyniku. Plik preview.html otwiera się lokalnie, bez trwałego zapisu. Generator symuluje prefiks klas oraz obsługę rzutów, nie interpretuje makr Roll20.
- Bez weryfikacji wizualnej i testu w grze. Lokalny Chromium był niedostępny, a zdalna przeglądarka nie połączyła się z serwerem podglądu. Do sprawdzenia na kopii postaci w Roll20 pozostają klasy CSS w trybie non-legacy, zapis i ponowne wczytanie starych checkboxów, zmiany kilku pól w krótkim odstępie, wygląd czatu i rzuty z makr. Sprawdzić też, czy wydane S.A.T.S. i karty Luck nie odnawiają się przy otwarciu.

## Astra — etap 2, interfejs PipBuck (2026-12-22)

Bazą jest f483e56d. Zmiany dotyczą tylko gałęzi astra/roll20-stabilization.

- Wspólny nagłówek zawiera dane postaci, S.A.T.S., karty Luck, Strain i Rads. Trzy paski pokazują pełne dziesiąte części puli. Przy zerowym maksimum pasek jest pusty. Wartości liczbowe pozostają bez zmian, także powyżej maksimum.
- STAT zawiera S.P.E.C.I.A.L. i osiem paneli lokacji z sumą ran oraz liczbą ręcznie oznaczonych okaleczeń. Kolor bursztynowy wskazuje zaznaczoną lokację. Automatyczne orzekanie okaleczeń zostaje na etap walki.
- SKILLS przechodzi z kolumn do kart przy szerokości kontenera do 680 px. Przy braku obsługi zapytań kontenerowych można przewijać siatkę. INV i DATA mają ręczne wpisy sprzętu, cech, magii i lotu przed wdrożeniem pełnej mechaniki. LOG używa istniejącego pola notes.
- Nawigacja używa jednej grupy radio i CSS. Nazwy klas mają jawny prefiks sheet-. Generator offline korzysta z tego samego HTML i CSS, bez przepisywania klas. Podgląd nie komunikuje się z Roll20 i nie utrwala danych po przeładowaniu.
- Zachowano wszystkie 194 dotychczasowe klucze atrybutów i 24 definicje rzutów. Dodano 11 kluczy foe_* (widok, pięć pól tekstowych i pięć wartości obliczanych). Bez migracji danych i zmian reguł MFD 1.

### Testy

- `node --test tests/sheet.test.mjs` — 15/15. Lista pól z etapu 1 jest w tests/legacy-fields.json. Dodatkowe przypadki obejmują powiązanie zakładek z CSS, zasoby, osiem lokacji i zachowanie wpisów.
- `node tools/preview.mjs && node tests/preview.cjs` — test na symulowanym DOM przeszedł, w tym 24 rzuty, wskaźniki i zgodność HTML.
- Kontrola porównawcza parsowanego HTML z etapem 1 potwierdziła zgodność typów, wartości, limitów i flag readonly oryginalnych pól.
- Weryfikacja wizualna i test Roll20 pozostają otwarte. W podglądzie rzeczywista przeglądarka po otwarciu sprawdza widoczność pięciu paneli i zgłasza niezgodność. W Roll20 osobno przetestować przełączanie zakładek, zmianę rozmiaru okna, wartość ukrytych pól pasków, rzut na czat i ponowne otwarcie kopii istniejącej postaci.

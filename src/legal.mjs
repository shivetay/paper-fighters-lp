// Treść stron prawnych. Każda funkcja dostaje dane wydawcy i zwraca HTML; EN i PL muszą mówić to samo.
// Opis danych odpowiada temu, co zapisuje serwer gry (repo paper-square-fighters, docs/02-architektura.md, „Konta”).

export const legal = {
  en: {
    privacy: {
      title: 'Privacy Policy',
      body: ({ name, address, email, date }) => `
<p class="meta">Effective date: ${date}</p>
<p>This policy explains what data the mobile game Paper Square Fighters (“the game”) and this website process, why, and what you can do about it.</p>
<div class="short">
<p><strong>In short.</strong> You play without registering. We do not ask for your real name, email address, phone number, contacts or location. We store a random account ID, your nickname and your results. You can delete your account in the game at any time.</p>
</div>

<h2>1. Who is responsible for your data</h2>
<p>The data controller is ${name}, ${address}, Poland. Contact for privacy matters: ${email}.</p>

<h2>2. What we process and why</h2>
<div class="scroll"><table>
<thead><tr><th scope="col">Data</th><th scope="col">Purpose</th><th scope="col">Legal basis (GDPR)</th></tr></thead>
<tbody>
<tr><td>Random account identifier created by the game. It is not a hardware or advertising ID.</td><td>Signing you in and keeping your progress</td><td>Contract, Art. 6(1)(b)</td></tr>
<tr><td>Nickname, avatar number, date of your last nickname change</td><td>Showing you to opponents and in rankings</td><td>Contract, Art. 6(1)(b)</td></tr>
<tr><td>Items you own and choose in the shop: emotes, board, drawing style and game theme</td><td>Showing the look you chose; opponents see your drawing style and the emotes you send</td><td>Contract, Art. 6(1)(b)</td></tr>
<tr><td>Ranking points, wins, times of recent ranked matches against the same opponent, in-game limits</td><td>Rankings, matches and preventing point farming</td><td>Contract, Art. 6(1)(b); legitimate interest in fair play, Art. 6(1)(f)</td></tr>
<tr><td>Groups you create or join, their names, group results and tournaments</td><td>Playing with friends</td><td>Contract, Art. 6(1)(b)</td></tr>
<tr><td>Your friends list, invites you send and receive, and players you block</td><td>Inviting friends, adding them to groups and stopping unwanted invites</td><td>Contract, Art. 6(1)(b); for blocks, legitimate interest in protecting players, Art. 6(1)(f)</td></tr>
<tr><td>Times and number of your taps during a match</td><td>Deciding the result and detecting cheating</td><td>Contract, Art. 6(1)(b); legitimate interest in fair play, Art. 6(1)(f)</td></tr>
<tr><td>Google account identifier, only if you choose “Connect Google”</td><td>Recovering your profile on another phone</td><td>Contract, Art. 6(1)(b)</td></tr>
<tr><td>Purchases, only if you buy something: product, purchase token and order number from Google Play, time, status (including refunds) and the profile or group that uses the purchase</td><td>Confirming and restoring purchases, handling refunds and complaints; preventing the same purchase from being used several times</td><td>Contract, Art. 6(1)(b); legitimate interest in preventing abuse and handling claims, Art. 6(1)(f)</td></tr>
<tr><td>IP address and technical connection data</td><td>Running and securing the server and this website</td><td>Legitimate interest in security, Art. 6(1)(f)</td></tr>
<tr><td>Crash reports, only if you agree: error type and place in the code, game version, phone model, system version and technical state, game mode and screen, time, random identifiers of the installation, session and report</td><td>Finding and fixing errors in the game</td><td>Consent, Art. 6(1)(a)</td></tr>
<tr><td>What you write to us by email</td><td>Answering you</td><td>Legitimate interest in handling requests, Art. 6(1)(f)</td></tr>
</tbody></table></div>
<p>When you connect Google, the game sends our server a sign-in token from Google. The token may contain your email address, name and photo. We use it only to verify the account and store only the Google account identifier.</p>
<p>You pay through Google Play. We never receive your card number or other payment details.</p>
<p>Providing this data is voluntary, but online play does not work without an account identifier. Offline training needs no account.</p>

<h2>3. What other players see</h2>
<p>Other players see your nickname, avatar, points, wins and match results. Members of your groups also see that you belong to the group. Your friends list and invites are visible only to you; each friend or invited player sees only their own connection with you. Anyone who knows your nickname can send you an invite, which you can decline or block. We do not tell a player that you have blocked them. A friend can add you to a group they belong to without asking again, and you can leave it at any time. Do not put personal data in your nickname or group names. Other players never see your Google identifier.</p>

<h2>4. Advertising</h2>
<p>The Android game shows ads from Google AdMob in the menu, in the profile, while searching for an opponent and after a match. Test builds show Google test ads.</p>
<ul>
<li>We request only <strong>non-personalised ads</strong>, which are not based on your past behaviour.</li>
<li>Google may still process your IP address, device identifiers, approximate location derived from the IP address, ad interactions and diagnostic data, to deliver and measure ads and prevent fraud.</li>
<li>Where the law requires it, including in the European Economic Area, the United Kingdom and Switzerland, the game asks for your choice before loading ads. The basis is your consent, Art. 6(1)(a). If you refuse, Google may show limited ads, which do not use advertising identifiers, or no ads. You can change your choice in the game settings under “Ad privacy”.</li>
<li>Ads do not appear during a match.</li>
<li>If your profile uses the “Remove ads” purchase, the game does not load these ads and does not ask for the choice described above.</li>
</ul>
<p>More: <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</a> and the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p>

<h2>5. Crash reports</h2>
<p>The Android game can send crash and error reports through Firebase Crashlytics, a Google service. It asks you once, after your first match, and sends nothing unless you agree.</p>
<ul>
<li>A report contains the type of error (for system-level crashes also its technical message) and the place in the code where it happened, the time, game version, phone model, system version, technical state of the phone such as free memory, storage and screen orientation, and the game mode and screen.</li>
<li>Google adds random identifiers of the game installation, session and report, which show how many installations an error affects. We have turned off separate session statistics, so Google gets this data only with a report. As with any connection, Google also receives your IP address.</li>
<li>We do not add your nickname, account identifier or Google identifier to reports.</li>
<li>You can change your mind at any time in the game settings under “Crash reports”. After you switch it off, the game stops sending reports and deletes those not yet sent, at the latest the next time it starts. Refusing does not affect the game.</li>
</ul>
<p>More: <a href="https://firebase.google.com/support/privacy">privacy and security in Firebase</a>.</p>

<h2>6. Who receives the data</h2>
<ul>
<li><strong>Hostinger</strong>: hosting of the game server and this website, located in the European Union (Germany).</li>
<li><strong>Cloudflare</strong>: storage of encrypted server backups, located in the European Union. Cloudflare does not have the key needed to read them.</li>
<li><strong>Google</strong>: app distribution and purchases through Google Play, optional Google sign-in, ads and, with your consent, crash reports. Google processes crash reports on our behalf.</li>
<li>Public authorities, where the law requires it.</li>
</ul>
<p>We do not sell your data. Google may process data outside the European Economic Area, including in the United States, on the basis of the safeguards provided for in the GDPR, such as the EU–US Data Privacy Framework or standard contractual clauses.</p>

<h2>7. How long we keep it</h2>
<ul>
<li>Account data and results: until you delete the account. The game ranking is reset once a year.</li>
<li>Friends and invites: until you or the other player remove them. Blocks: until you lift them by inviting that player. All of them also disappear when either of you deletes their account.</li>
<li>Purchases: the link to your profile until you delete the account or move the purchase to another profile, also after a refund. The purchase record itself stays without a link to your profile, so that you can restore the purchase and nobody can use it twice. We keep it for as long as we offer purchases in the game and as long as claims related to them are possible.</li>
<li>Server backups: we make an encrypted copy of the game data every night and delete it automatically after 30 days. Data you delete disappears from the backups within that time.</li>
<li>Technical logs: for as long as needed to run and secure the server.</li>
<li>Crash reports: Google keeps them with their identifiers for 90 days and then starts deleting them.</li>
<li>Emails: for as long as needed to handle your request and to show that we did.</li>
</ul>
<p>Uninstalling the game does not delete your account on the server. See <a href="/delete-account">how to delete your account</a>.</p>

<h2>8. Data on your phone</h2>
<p>The game keeps your account identifier in the secure storage of your phone and your sound, vibration, avatar and crash report settings and whether ads are removed in the app’s memory. You remove them by uninstalling the game or clearing its data.</p>

<h2>9. Your rights</h2>
<p>You can ask for access to your data, a copy, correction, deletion, restriction of processing or transfer, and you can object to processing based on legitimate interest. You can withdraw consent at any time, which does not affect earlier processing. Write to ${email} and include your nickname. We reply within one month.</p>
<p>You can also complain to your data protection authority. In Poland this is the President of the Personal Data Protection Office (<a href="https://uodo.gov.pl/en">uodo.gov.pl</a>).</p>

<h2>10. Children</h2>
<p>The game is intended for people aged 13 or older and is not directed at children. If you believe a younger child has given us data, write to us and we will delete it. Where local law requires a parent’s consent for a teenager’s data, a parent or guardian should give it.</p>

<h2>11. Automated decisions</h2>
<p>The server automatically decides match results and may withhold points from a match with tapping that looks automated. These decisions only affect the game and have no legal or similarly significant effect on you. If you think it was a mistake, write to us.</p>

<h2>12. This website</h2>
<p>The website uses no cookies, analytics or advertising. The hosting provider processes IP addresses in order to deliver the pages.</p>

<h2>13. Changes</h2>
<p>We publish changes on this page with a new effective date. If a change is significant, we will also announce it in the game or in the store.</p>`,
    },
    terms: {
      title: 'Terms of Service',
      body: ({ name, address, email, date }) => `
<p class="meta">Effective date: ${date}</p>

<h2>1. General</h2>
<p>These terms govern the use of the mobile game Paper Square Fighters (“the game”), provided by ${name}, ${address}, Poland, contact: ${email}. By starting to play online you accept these terms. How we handle data is described in the <a href="/privacy">Privacy Policy</a>.</p>

<h2>2. What we provide</h2>
<p>The game offers short one-on-one matches online, matches against bots, offline training, rankings, groups and group tournaments. The game is free to play and offers optional purchases.</p>
<p>You need a phone or tablet with a supported system version, as shown in the store, and an internet connection for online play. Your operator may charge you for data transfer.</p>

<h2>3. Age</h2>
<p>The game is intended for people aged 13 or older. If you are a minor, play with the consent of a parent or guardian.</p>

<h2>4. Your account</h2>
<ul>
<li>An account is created automatically when you first play online. The agreement on using the online features begins then.</li>
<li>If you have not connected a Google account, uninstalling the game or clearing its data may mean losing access to your profile.</li>
<li>You can end the agreement at any time by <a href="/delete-account">deleting your account</a>. Deletion is permanent.</li>
</ul>

<h2>5. Fair play</h2>
<p>You may not:</p>
<ul>
<li>use auto-clickers, bots or modified versions of the game, or interfere with communication with the server;</li>
<li>arrange match results or use several accounts to gain ranking points;</li>
<li>exploit bugs to gain an advantage;</li>
<li>use nicknames or group names that are unlawful, offensive or hateful, impersonate others or contain personal data;</li>
<li>provide any other unlawful content or disrupt the game for others.</li>
</ul>
<p>Depending on how serious the violation is, we may change a nickname or group name, withhold or remove ranking points, or suspend or delete an account. If you disagree, write to us and we will review the decision.</p>

<h2>6. Virtual content</h2>
<p>Points, energy, avatars and other items in the game have no monetary value and cannot be exchanged for money. This does not limit your right to a refund for a purchase. The ranking is reset once a year.</p>

<h2>7. Ads and purchases</h2>
<p>The game may show ads outside matches. On Android you can remove them with a purchase and buy more places for your group and style packs.</p>
<ul>
<li><strong>“Remove ads”</strong> is a one-time purchase, not a subscription. It removes the ads in the menu, in the profile, while searching for an opponent and after a match. It gives no advantage in matches. If we add ads that you choose to watch for a reward, they will stay available to you.</li>
<li><strong>Style packs</strong> are one-time purchases that unlock avatars, emotes, boards, pens or themes for good. The shop shows what is in each pack. They only change how the game looks and give no advantage in matches.</li>
<li><strong>“6 more places”</strong> adds 6 permanent places to one group. You can buy it many times, up to 100 players in a group, and it gives no advantage in matches. Any member can buy it. The places belong to the group, not to you: they stay when you leave, they cannot be moved to another group, and they disappear if the group is deleted. A tournament still has up to 10 players.</li>
<li><strong>If the places cannot be added</strong>, for example because the group was deleted during the payment, you can use the purchase for another group you belong to. Google refunds a purchase that was not used within 3 days.</li>
<li><strong>How long it works.</strong> For as long as we offer the game, with no time limit set in advance.</li>
<li><strong>Price and payment.</strong> Google Play shows the full price before you buy and handles the payment. You buy from the seller named in the <a href="https://play.google.com/about/play-terms/">Google Play Terms of Service</a>. We provide the content and are responsible for it working in the game.</li>
<li><strong>Delivery.</strong> Ads disappear, the pack unlocks or the places are added once Google confirms the payment and our server confirms the purchase, usually right away.</li>
<li><strong>Your Google Play account.</strong> “Remove ads” and style packs belong to the Google Play account you used and work on one game profile at a time. After you change your phone or profile, choose “Restore purchases” in the shop. This moves these purchases to your current profile.</li>
<li><strong>Refunds and withdrawal.</strong> Request a refund <a href="https://support.google.com/googleplay/answer/2479637">from Google</a>. Later than 48 hours after the purchase, you can also write to us. The Google Play Terms explain your right to withdraw from the contract and when you lose it. After a refund the ads come back, the items from the pack are locked again or the group loses the 6 places. Members who are already in the group stay, but nobody new can join until there is a free place.</li>
<li><strong>Minors.</strong> If you are under 18, ask a parent or guardian for consent before you buy.</li>
</ul>

<h2>8. Availability and changes</h2>
<p>We are still developing the game. We may change its rules, balance and content, and take the servers offline for maintenance. If we decide to shut down the online features, we will announce it in advance on this website or in the game. This does not limit your rights related to purchases.</p>

<h2>9. Copyright</h2>
<p>The rights to the game, its name and graphics belong to the provider or its licensors. You may use the game for personal, non-commercial purposes. You may record and share your gameplay.</p>

<h2>10. Complaints</h2>
<p>Send complaints to ${email}. Describe the problem and include your nickname. If it concerns a purchase, add the order number from the Google Play receipt. We reply within 14 days. If purchased content does not work as described, you have the rights that consumer law gives you, whatever the store’s refund rules say. Consumers may also use out-of-court dispute resolution; information is available from the Polish Office of Competition and Consumer Protection (<a href="https://uokik.gov.pl/">uokik.gov.pl</a>).</p>

<h2>11. Final provisions</h2>
<p>These terms are governed by Polish law. They do not limit the rights you have as a consumer under mandatory provisions, including those of the country where you live. We publish changes to these terms on this page with a new effective date. If you do not accept a change, you can delete your account.</p>`,
    },
    'delete-account': {
      title: 'Delete your account and data',
      body: ({ email }) => `
<p>This page explains how to delete your Paper Square Fighters account and the data linked to it.</p>

<h2>In the game</h2>
<ol>
<li>Open Paper Square Fighters.</li>
<li>Go to <strong>Settings</strong> and choose <strong>Delete account</strong>.</li>
<li>Confirm twice.</li>
</ol>
<p>The account is deleted immediately and cannot be restored.</p>

<h2>If you have already uninstalled the game</h2>
<p><strong>Your profile was connected to Google:</strong> install the game again, choose “Connect Google” in your profile, switch to the saved profile and delete the account as described above.</p>
<p><strong>It was not connected:</strong> write to ${email} with the subject “Delete account” and include your nickname, exactly as it appears in the game.</p>
<p>We do not know players’ email addresses, so we need to make sure nobody deletes someone else’s account. We wait 14 days from your request. If nobody plays on the account during that time, we delete it, no later than 30 days after the request.</p>

<h2>What is deleted</h2>
<ul>
<li>your account identifier, nickname, avatar and shop items,</li>
<li>the link to your Google account,</li>
<li>ranking points, wins and match history used by the ranking,</li>
<li>your membership of groups, with your group points and tournament results,</li>
<li>your friends, invites and blocks; you also disappear from other players’ lists.</li>
</ul>
<p>Deleting the account does not refund purchases. Places you bought stay with the group. “Remove ads” and style packs stay with your Google Play account, so you can move them to a new profile with “Restore purchases” in the shop.</p>
<p>If you own a group, another member becomes its owner. A group with no members left is deleted.</p>

<h2>What may remain</h2>
<p>Encrypted server backups, which we delete automatically after 30 days. We use them only to restore the game after a failure.</p>
<p>Records of purchases, without a link to your deleted profile: they let you restore a purchase and prevent it from being used twice.</p>
<p>Technical server logs, kept for as long as needed to run and secure the server, and our email exchange about your request. Crash reports, if you agreed to them, are not linked to your account, so we cannot find yours; Google keeps them for 90 days and then starts deleting them. Details are in the <a href="/privacy">Privacy Policy</a>.</p>

<h2>Deleting only some of your data</h2>
<p>To have only part of your data deleted, for example your group membership, leave the group in the game or write to ${email}.</p>`,
    },
    contact: {
      title: 'Contact',
      body: ({ name, address, email }) => `
<dl>
<dt>Publisher</dt><dd>${name}</dd>
<dt>Address</dt><dd>${address}, Poland</dd>
<dt>Email</dt><dd>${email}</dd>
</dl>
<p>If you are writing about your account, include your nickname. We reply within 14 days.</p>
<p>Want to delete your account? You can do it yourself in the game: <a href="/delete-account">see how</a>.</p>`,
    },
  },

  pl: {
    privacy: {
      title: 'Polityka prywatności',
      body: ({ name, address, email, date }) => `
<p class="meta">Obowiązuje od: ${date}</p>
<p>Ta polityka wyjaśnia, jakie dane przetwarzają gra mobilna Paper Square Fighters („gra”) i ta strona, po co to robią i co możesz z tym zrobić.</p>
<div class="short">
<p><strong>W skrócie.</strong> Grasz bez rejestracji. Nie prosimy o imię i nazwisko, e-mail, numer telefonu, kontakty ani lokalizację. Zapisujemy losowy identyfikator konta, nick i wyniki. Konto usuniesz w grze w każdej chwili.</p>
</div>

<h2>1. Kto odpowiada za dane</h2>
<p>Administratorem danych jest ${name}, ${address}. Kontakt w sprawach prywatności: ${email}.</p>

<h2>2. Co przetwarzamy i po co</h2>
<div class="scroll"><table>
<thead><tr><th scope="col">Dane</th><th scope="col">Cel</th><th scope="col">Podstawa (RODO)</th></tr></thead>
<tbody>
<tr><td>Losowy identyfikator konta utworzony przez grę. Nie jest to identyfikator sprzętowy ani reklamowy.</td><td>Logowanie i zachowanie postępów</td><td>Umowa, art. 6 ust. 1 lit. b</td></tr>
<tr><td>Nick, numer awatara, data ostatniej zmiany nicku</td><td>Pokazanie Cię rywalom i w rankingach</td><td>Umowa, art. 6 ust. 1 lit. b</td></tr>
<tr><td>Posiadane i wybrane rzeczy ze sklepu: emotki, kartka, styl rysowania i motyw gry</td><td>Wygląd gry według Twojego wyboru; rywal widzi styl rysowania i wysłane emotki</td><td>Umowa, art. 6 ust. 1 lit. b</td></tr>
<tr><td>Punkty rankingu, wygrane, czas ostatnich meczów rankingowych z tym samym rywalem, limity w grze</td><td>Rankingi, mecze i ochrona przed nabijaniem punktów</td><td>Umowa, art. 6 ust. 1 lit. b; uzasadniony interes: uczciwa gra, art. 6 ust. 1 lit. f</td></tr>
<tr><td>Grupy, które zakładasz lub do których dołączasz, ich nazwy, wyniki i turnieje</td><td>Gra ze znajomymi</td><td>Umowa, art. 6 ust. 1 lit. b</td></tr>
<tr><td>Lista znajomych, wysłane i otrzymane zaproszenia oraz zablokowani przez Ciebie gracze</td><td>Zapraszanie znajomych, dodawanie ich do grup i ochrona przed niechcianymi zaproszeniami</td><td>Umowa, art. 6 ust. 1 lit. b; przy blokadach uzasadniony interes: ochrona graczy, art. 6 ust. 1 lit. f</td></tr>
<tr><td>Czas i liczba tapnięć w trakcie meczu</td><td>Ustalenie wyniku i wykrywanie oszustw</td><td>Umowa, art. 6 ust. 1 lit. b; uzasadniony interes: uczciwa gra, art. 6 ust. 1 lit. f</td></tr>
<tr><td>Identyfikator konta Google, tylko gdy wybierzesz „Connect Google”</td><td>Odzyskanie profilu na innym telefonie</td><td>Umowa, art. 6 ust. 1 lit. b</td></tr>
<tr><td>Zakupy, tylko gdy coś kupisz: produkt, token zakupu i numer zamówienia z Google Play, czas, stan (także zwrot) oraz profil albo grupa, które korzystają z zakupu</td><td>Potwierdzanie i przywracanie zakupów, obsługa zwrotów i reklamacji; ochrona przed wielokrotnym użyciem tego samego zakupu</td><td>Umowa, art. 6 ust. 1 lit. b; uzasadniony interes: ochrona przed nadużyciami i obsługa roszczeń, art. 6 ust. 1 lit. f</td></tr>
<tr><td>Adres IP i techniczne dane połączenia</td><td>Działanie i bezpieczeństwo serwera oraz tej strony</td><td>Uzasadniony interes: bezpieczeństwo, art. 6 ust. 1 lit. f</td></tr>
<tr><td>Raporty awarii, tylko za Twoją zgodą: rodzaj błędu i miejsce w kodzie, wersja gry, model telefonu, wersja i stan techniczny systemu, tryb i ekran gry, czas, losowe identyfikatory instalacji, sesji i raportu</td><td>Znajdowanie i naprawianie błędów gry</td><td>Zgoda, art. 6 ust. 1 lit. a</td></tr>
<tr><td>Treść e-maili, które do nas wysyłasz</td><td>Odpowiedź na wiadomość</td><td>Uzasadniony interes: obsługa zgłoszeń, art. 6 ust. 1 lit. f</td></tr>
</tbody></table></div>
<p>Gdy łączysz konto Google, gra wysyła na nasz serwer token logowania od Google. Token może zawierać Twój e-mail, imię i nazwisko oraz zdjęcie. Używamy go tylko do sprawdzenia konta, a zapisujemy wyłącznie identyfikator konta Google.</p>
<p>Płacisz przez Google Play. Nigdy nie dostajemy numeru Twojej karty ani innych danych płatniczych.</p>
<p>Podanie danych jest dobrowolne, ale gra online nie działa bez identyfikatora konta. Trening offline nie wymaga konta.</p>

<h2>3. Co widzą inni gracze</h2>
<p>Inni gracze widzą Twój nick, awatar, punkty, wygrane i wyniki meczów. Członkowie Twoich grup widzą też, że do nich należysz. Listę znajomych i zaproszenia widzisz tylko Ty, a znajomy lub zaproszony gracz widzi tylko swoje powiązanie z Tobą. Zaproszenie może Ci wysłać każdy, kto zna Twój nick, a Ty możesz je odrzucić albo zablokować gracza. Nie informujemy go o blokadzie. Znajomy może dodać Cię do grupy, do której należy, bez ponownego pytania, a Ty możesz z niej wyjść w każdej chwili. Nie wpisuj danych osobowych w nicku ani w nazwach grup. Identyfikatora Google inni gracze nie widzą nigdy.</p>

<h2>4. Reklamy</h2>
<p>Gra na Androida pokazuje reklamy Google AdMob w menu, w profilu, przy szukaniu rywala i po meczu. Wersje testowe pokazują reklamy testowe Google.</p>
<ul>
<li>Prosimy tylko o <strong>reklamy niespersonalizowane</strong>, czyli takie, których nie dobiera się na podstawie Twoich wcześniejszych zachowań.</li>
<li>Google może mimo to przetwarzać adres IP, identyfikatory urządzenia, przybliżoną lokalizację ustaloną z adresu IP, interakcje z reklamami i dane diagnostyczne, żeby wyświetlać i mierzyć reklamy oraz zapobiegać nadużyciom.</li>
<li>Tam, gdzie wymaga tego prawo, w tym w Europejskim Obszarze Gospodarczym, Wielkiej Brytanii i Szwajcarii, gra pyta o Twój wybór przed wczytaniem reklam. Podstawą jest Twoja zgoda, art. 6 ust. 1 lit. a. Jeśli odmówisz, Google może pokazać reklamy ograniczone, które nie używają identyfikatorów reklamowych, albo żadnych. Wybór zmienisz w ustawieniach gry, w „Ad privacy”.</li>
<li>W trakcie meczu reklam nie ma.</li>
<li>Jeśli Twój profil korzysta z zakupu „Remove ads”, gra nie wczytuje tych reklam i nie pyta o wybór opisany wyżej.</li>
</ul>
<p>Więcej: <a href="https://policies.google.com/technologies/partner-sites?hl=pl">jak Google używa informacji z aplikacji korzystających z jego usług</a> i <a href="https://policies.google.com/privacy?hl=pl">Polityka prywatności Google</a>.</p>

<h2>5. Raporty awarii</h2>
<p>Gra na Androida może wysyłać raporty o awariach i błędach przez Firebase Crashlytics, usługę Google. Pyta o to raz, po pierwszym meczu, i bez Twojej zgody nic nie wysyła.</p>
<ul>
<li>Raport zawiera rodzaj błędu (przy awarii na poziomie systemu także jego techniczny opis) i miejsce w kodzie, w którym wystąpił, czas, wersję gry, model telefonu, wersję systemu, stan techniczny telefonu, na przykład wolną pamięć, miejsce na dane i ułożenie ekranu, oraz tryb i ekran gry.</li>
<li>Google dodaje losowe identyfikatory instalacji gry, sesji i raportu, które pokazują, ilu instalacji dotyczy błąd. Osobne statystyki sesji wyłączyliśmy, więc Google dostaje te dane tylko razem z raportem. Jak przy każdym połączeniu, Google otrzymuje też Twój adres IP.</li>
<li>Nie dodajemy do raportów Twojego nicku, identyfikatora konta ani identyfikatora Google.</li>
<li>Zdanie zmienisz w każdej chwili w ustawieniach gry, w „Crash reports”. Po wyłączeniu gra przestaje wysyłać raporty i usuwa te jeszcze niewysłane, najpóźniej przy następnym uruchomieniu. Odmowa nie wpływa na grę.</li>
</ul>
<p>Więcej: <a href="https://firebase.google.com/support/privacy?hl=pl">prywatność i bezpieczeństwo w Firebase</a>.</p>

<h2>6. Kto otrzymuje dane</h2>
<ul>
<li><strong>Hostinger</strong>: hosting serwera gry i tej strony, który znajduje się w Unii Europejskiej (Niemcy).</li>
<li><strong>Cloudflare</strong>: przechowywanie zaszyfrowanych kopii zapasowych serwera w Unii Europejskiej. Cloudflare nie ma klucza, który pozwala je odczytać.</li>
<li><strong>Google</strong>: dystrybucja i zakupy przez Google Play, opcjonalne logowanie Google, reklamy i, za Twoją zgodą, raporty awarii. Raporty awarii Google przetwarza w naszym imieniu.</li>
<li>Organy publiczne, gdy wymaga tego prawo.</li>
</ul>
<p>Nie sprzedajemy danych. Google może przetwarzać dane poza Europejskim Obszarem Gospodarczym, w tym w USA, z zabezpieczeniami przewidzianymi w RODO, takimi jak Ramy ochrony danych UE–USA albo standardowe klauzule umowne.</p>

<h2>7. Jak długo przechowujemy dane</h2>
<ul>
<li>Dane konta i wyniki: do usunięcia konta. Ranking gry zerujemy raz w roku.</li>
<li>Znajomi i zaproszenia: do usunięcia przez Ciebie lub drugiego gracza. Blokady: do chwili, gdy je zdejmiesz, zapraszając tego gracza. Wszystkie znikają też, gdy jedno z Was usunie konto.</li>
<li>Zakupy: powiązanie z profilem do usunięcia konta albo przeniesienia zakupu na inny profil, także po zwrocie pieniędzy. Sam zapis zakupu zostaje bez powiązania z Twoim profilem, żeby dało się przywrócić zakup i żeby nikt nie użył go dwa razy. Trzymamy go tak długo, jak oferujemy zakupy w grze i jak długo możliwe są związane z nimi roszczenia.</li>
<li>Kopie zapasowe serwera: co noc robimy zaszyfrowaną kopię danych gry i automatycznie kasujemy ją po 30 dniach. W tym czasie usunięte dane znikają także z kopii.</li>
<li>Logi techniczne: tak długo, jak są potrzebne do działania i bezpieczeństwa serwera.</li>
<li>Raporty awarii: Google przechowuje je razem z identyfikatorami przez 90 dni, a potem zaczyna je usuwać.</li>
<li>E-maile: tak długo, jak wymaga tego obsługa zgłoszenia i wykazanie, że je załatwiliśmy.</li>
</ul>
<p>Odinstalowanie gry nie usuwa konta z serwera. Zobacz, <a href="/pl/delete-account">jak usunąć konto</a>.</p>

<h2>8. Dane w telefonie</h2>
<p>Gra trzyma identyfikator konta w bezpiecznym magazynie telefonu, a ustawienia dźwięku, wibracji, awatara i raportów awarii oraz informację, czy reklamy są wyłączone, w pamięci aplikacji. Usuniesz je, odinstalowując grę albo czyszcząc jej dane.</p>

<h2>9. Twoje prawa</h2>
<p>Możesz żądać dostępu do danych, ich kopii, sprostowania, usunięcia, ograniczenia przetwarzania lub przeniesienia, a także sprzeciwić się przetwarzaniu opartemu na uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili, co nie wpływa na wcześniejsze przetwarzanie. Napisz na ${email} i podaj swój nick. Odpowiadamy w ciągu miesiąca.</p>
<p>Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (<a href="https://uodo.gov.pl/">uodo.gov.pl</a>).</p>

<h2>10. Dzieci</h2>
<p>Gra jest przeznaczona dla osób od 13 lat i nie jest skierowana do dzieci. Jeśli uważasz, że dane przekazało nam młodsze dziecko, napisz, a je usuniemy. Tam, gdzie prawo wymaga zgody rodzica na przetwarzanie danych nastolatka, powinien ją wyrazić rodzic lub opiekun.</p>

<h2>11. Decyzje automatyczne</h2>
<p>Serwer automatycznie rozstrzyga mecze i może nie przyznać punktów za mecz, w którym tapnięcia wyglądają na automatyczne. Te decyzje dotyczą tylko gry i nie mają dla Ciebie skutków prawnych ani podobnie istotnych. Jeśli uważasz, że to pomyłka, napisz do nas.</p>

<h2>12. Ta strona</h2>
<p>Strona nie używa plików cookie, analityki ani reklam. Dostawca hostingu przetwarza adresy IP, żeby ją wyświetlić.</p>

<h2>13. Zmiany</h2>
<p>Zmiany publikujemy na tej stronie z nową datą. O istotnych zmianach poinformujemy też w grze albo w sklepie.</p>`,
    },
    terms: {
      title: 'Regulamin',
      body: ({ name, address, email, date }) => `
<p class="meta">Obowiązuje od: ${date}</p>

<h2>1. Postanowienia ogólne</h2>
<p>Regulamin określa zasady korzystania z gry mobilnej Paper Square Fighters („gra”). Usługodawcą jest ${name}, ${address}, kontakt: ${email}. Rozpoczynając grę online, akceptujesz regulamin. Sposób przetwarzania danych opisuje <a href="/pl/privacy">Polityka prywatności</a>.</p>

<h2>2. Co udostępniamy</h2>
<p>Gra oferuje krótkie pojedynki online, mecze z botami, trening offline, rankingi, grupy i turnieje w grupach. Gra jest bezpłatna i oferuje dobrowolne zakupy.</p>
<p>Potrzebujesz telefonu lub tabletu z obsługiwaną wersją systemu, podaną w sklepie, a do gry online także internetu. Operator może naliczyć opłaty za transmisję danych.</p>

<h2>3. Wiek</h2>
<p>Gra jest przeznaczona dla osób od 13 lat. Jeśli nie masz 18 lat, graj za zgodą rodzica lub opiekuna.</p>

<h2>4. Konto</h2>
<ul>
<li>Konto powstaje automatycznie przy pierwszej grze online. Wtedy zawierasz umowę o korzystanie z funkcji online.</li>
<li>Jeśli nie połączysz konta Google, odinstalowanie gry lub wyczyszczenie jej danych może oznaczać utratę dostępu do profilu.</li>
<li>Umowę możesz zakończyć w każdej chwili, <a href="/pl/delete-account">usuwając konto</a>. Usunięcia nie da się cofnąć.</li>
</ul>

<h2>5. Uczciwa gra</h2>
<p>Zabronione jest:</p>
<ul>
<li>używanie autoklikerów, botów i zmodyfikowanych wersji gry oraz ingerowanie w komunikację z serwerem;</li>
<li>ustawianie wyników meczów i używanie kilku kont do zdobywania punktów rankingu;</li>
<li>wykorzystywanie błędów gry dla przewagi;</li>
<li>używanie nicków i nazw grup, które są bezprawne, obraźliwe, nawołują do nienawiści, podszywają się pod innych albo zawierają dane osobowe;</li>
<li>dostarczanie innych treści bezprawnych i zakłócanie gry innym.</li>
</ul>
<p>W zależności od wagi naruszenia możemy zmienić nick lub nazwę grupy, nie przyznać albo odebrać punkty rankingu, zawiesić lub usunąć konto. Jeśli się nie zgadzasz, napisz do nas, a sprawdzimy decyzję jeszcze raz.</p>

<h2>6. Treści wirtualne</h2>
<p>Punkty, energia, awatary i inne elementy gry nie mają wartości pieniężnej i nie można ich wymienić na pieniądze. Nie ogranicza to prawa do zwrotu pieniędzy za zakup. Ranking zerujemy raz w roku.</p>

<h2>7. Reklamy i zakupy</h2>
<p>Gra może pokazywać reklamy poza meczem. Na Androidzie możesz je usunąć za opłatą oraz dokupić miejsca w grupie i pakiety stylistyczne.</p>
<ul>
<li><strong>„Remove ads”</strong> to zakup jednorazowy, a nie subskrypcja. Usuwa reklamy w menu, w profilu, przy szukaniu rywala i po meczu. Nie daje przewagi w meczach. Jeśli dodamy reklamy, które oglądasz z własnego wyboru za nagrodę, nadal będą dla Ciebie dostępne.</li>
<li><strong>Pakiety stylistyczne</strong> to zakupy jednorazowe, które na stałe odblokowują awatary, emotki, kartki, style rysowania albo motywy. Zawartość każdego pakietu pokazuje sklep. Zmieniają tylko wygląd gry i nie dają przewagi w meczach.</li>
<li><strong>„6 more places”</strong> dodaje jednej grupie 6 miejsc na stałe. Możesz kupić je wiele razy, do 100 graczy w grupie. Nie dają przewagi w meczach. Kupić może każdy członek grupy. Miejsca należą do grupy, a nie do Ciebie: zostają po Twoim odejściu, nie da się ich przenieść do innej grupy i znikają, gdy grupa zostanie skasowana. Turniej nadal ma do 10 graczy.</li>
<li><strong>Jeśli miejsc nie da się dodać</strong>, na przykład dlatego, że grupę skasowano w trakcie płatności, możesz użyć zakupu w innej grupie, do której należysz. Zakup nieużyty w ciągu 3 dni zwraca Google.</li>
<li><strong>Jak długo działa.</strong> Tak długo, jak oferujemy grę, bez z góry ustalonego terminu.</li>
<li><strong>Cena i płatność.</strong> Pełną cenę pokazuje przed zakupem Google Play, które obsługuje też płatność. Kupujesz od sprzedawcy wskazanego w <a href="https://play.google.com/about/play-terms/">Warunkach korzystania z Google Play</a>. My dostarczamy treść i odpowiadamy za to, że działa w grze.</li>
<li><strong>Dostarczenie.</strong> Reklamy znikają, pakiet się odblokowuje albo grupa dostaje miejsca, gdy Google potwierdzi płatność, a nasz serwer zakup, zwykle od razu.</li>
<li><strong>Konto Google Play.</strong> „Remove ads” i pakiety stylistyczne należą do konta Google Play, z którego je kupiono, i działają na jednym profilu gry naraz. Po zmianie telefonu lub profilu wybierz w sklepie „Restore purchases”. Te zakupy przejdą wtedy na obecny profil.</li>
<li><strong>Zwroty i odstąpienie od umowy.</strong> O zwrot pieniędzy poproś <a href="https://support.google.com/googleplay/answer/2479637?hl=pl">Google</a>. Gdy od zakupu minęło ponad 48 godzin, możesz też napisać do nas. Prawo odstąpienia od umowy i sytuacje, w których je tracisz, opisują Warunki korzystania z Google Play. Po zwrocie pieniędzy reklamy wracają, rzeczy z pakietu znów są zablokowane albo grupa traci 6 miejsc. Obecni członkowie zostają, ale nikt nowy nie dołączy, dopóki nie zwolni się miejsce.</li>
<li><strong>Osoby niepełnoletnie.</strong> Jeśli nie masz 18 lat, przed zakupem poproś o zgodę rodzica lub opiekuna.</li>
</ul>

<h2>8. Dostępność i zmiany gry</h2>
<p>Wciąż rozwijamy grę. Możemy zmieniać jej zasady, balans i zawartość oraz wyłączać serwery na czas prac. Jeśli zdecydujemy się zakończyć działanie funkcji online, zapowiemy to wcześniej na tej stronie albo w grze. Nie ogranicza to Twoich praw związanych z zakupami.</p>

<h2>9. Prawa autorskie</h2>
<p>Prawa do gry, jej nazwy i grafiki należą do usługodawcy lub jego licencjodawców. Możesz korzystać z gry na własny, niekomercyjny użytek. Możesz nagrywać swoją rozgrywkę i ją udostępniać.</p>

<h2>10. Reklamacje</h2>
<p>Reklamacje wysyłaj na ${email}. Opisz problem i podaj swój nick. Jeśli chodzi o zakup, dodaj numer zamówienia z potwierdzenia Google Play. Odpowiadamy w ciągu 14 dni. Jeśli kupiona treść nie działa zgodnie z opisem, przysługują Ci prawa z przepisów o ochronie konsumentów, niezależnie od zasad zwrotów w sklepie. Konsument może też skorzystać z pozasądowego rozwiązywania sporów; informacje udostępnia UOKiK (<a href="https://uokik.gov.pl/">uokik.gov.pl</a>).</p>

<h2>11. Postanowienia końcowe</h2>
<p>Regulamin podlega prawu polskiemu. Nie ogranicza praw, które masz jako konsument na podstawie przepisów bezwzględnie obowiązujących, także w kraju, w którym mieszkasz. Zmiany regulaminu publikujemy na tej stronie z nową datą. Jeśli ich nie akceptujesz, możesz usunąć konto.</p>`,
    },
    'delete-account': {
      title: 'Usuwanie konta i danych',
      body: ({ email }) => `
<p>Ta strona wyjaśnia, jak usunąć konto w grze Paper Square Fighters i powiązane z nim dane.</p>

<h2>W grze</h2>
<ol>
<li>Otwórz Paper Square Fighters.</li>
<li>Wejdź w <strong>Settings</strong> i wybierz <strong>Delete account</strong>.</li>
<li>Potwierdź dwa razy.</li>
</ol>
<p>Konto znika od razu i nie da się go przywrócić.</p>

<h2>Gdy gra jest już odinstalowana</h2>
<p><strong>Profil był połączony z Google:</strong> zainstaluj grę ponownie, wybierz w profilu „Connect Google”, przejdź na zapisany profil i usuń konto jak wyżej.</p>
<p><strong>Nie był połączony:</strong> napisz na ${email} z tematem „Usunięcie konta” i podaj nick dokładnie tak, jak wygląda w grze.</p>
<p>Nie znamy adresów e-mail graczy, więc musimy się upewnić, że nikt nie usuwa cudzego konta. Czekamy 14 dni od zgłoszenia. Jeśli w tym czasie nikt nie zagra na tym koncie, usuwamy je, najpóźniej 30 dni po zgłoszeniu.</p>

<h2>Co usuwamy</h2>
<ul>
<li>identyfikator konta, nick, awatar i rzeczy ze sklepu,</li>
<li>powiązanie z kontem Google,</li>
<li>punkty rankingu, wygrane i historię meczów używaną przez ranking,</li>
<li>członkostwo w grupach razem z punktami i wynikami turniejów,</li>
<li>znajomych, zaproszenia i blokady; znikasz też z list innych graczy.</li>
</ul>
<p>Usunięcie konta nie oznacza zwrotu pieniędzy za zakupy. Kupione miejsca zostają w grupie. „Remove ads” i pakiety stylistyczne zostają przy Twoim koncie Google Play, więc przeniesiesz je na nowy profil przez „Restore purchases” w sklepie.</p>
<p>Jeśli masz własną grupę, przejmuje ją inny członek. Grupa bez członków znika.</p>

<h2>Co może zostać</h2>
<p>Zaszyfrowane kopie zapasowe serwera, które automatycznie kasujemy po 30 dniach. Używamy ich tylko do przywrócenia gry po awarii.</p>
<p>Zapisy zakupów bez powiązania z usuniętym profilem: pozwalają przywrócić zakup i chronią przed użyciem go dwa razy.</p>
<p>Logi techniczne serwera, przechowywane tak długo, jak są potrzebne do jego działania i bezpieczeństwa, oraz korespondencja w sprawie zgłoszenia. Raporty awarii, jeśli była na nie zgoda, nie są powiązane z kontem, więc nie umiemy wskazać Twoich; Google przechowuje je przez 90 dni, a potem zaczyna usuwać. Szczegóły są w <a href="/pl/privacy">Polityce prywatności</a>.</p>

<h2>Usunięcie części danych</h2>
<p>Jeśli chcesz usunąć tylko część danych, na przykład członkostwo w grupie, wyjdź z grupy w grze albo napisz na ${email}.</p>`,
    },
    contact: {
      title: 'Kontakt',
      body: ({ name, address, email }) => `
<dl>
<dt>Wydawca</dt><dd>${name}</dd>
<dt>Adres</dt><dd>${address}</dd>
<dt>E-mail</dt><dd>${email}</dd>
</dl>
<p>Gdy piszesz w sprawie konta, podaj swój nick. Odpowiadamy w ciągu 14 dni.</p>
<p>Chcesz usunąć konto? Zrobisz to samodzielnie w grze: <a href="/pl/delete-account">zobacz jak</a>.</p>`,
    },
  },
};

import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.38.0:0',
  releaseNotes: {
    en_US: `Updated Vaultwarden to 1.38.0.

**Security**

- Fixes two medium-severity vulnerabilities, in admin panel role changes and in account recovery enrollment.

**Features**

- Log in with a passkey from the web vault and the Chrome, Edge and Opera extensions.
- Support for Bitwarden's newer account encryption, used by default for new accounts.
- Sends can be limited to specific people, verified by a code sent by email (needs SMTP).
- Members covered by the organization data ownership policy get their own My Items collection. If the policy was already on, turn it off and back on to create those collections.

**Before updating**

- Bitwarden clients 2026.12.0 and newer require this update. Accounts created on 1.38.0 or upgraded to V2 encryption need Bitwarden 2026.10.1 or newer.
- By default, Vaultwarden blocks enabling the account recovery policy without the single-organization policy and blocks turning the single-organization policy off while account recovery is on.

[Full release notes](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0)`,
    es_ES: `Vaultwarden actualizado a 1.38.0.

**Seguridad**

- Corrige dos vulnerabilidades de gravedad media, en los cambios de rol del panel de administración y en la inscripción en la recuperación de cuentas.

**Novedades**

- Inicio de sesión con una llave de acceso (passkey) desde la bóveda web y las extensiones de Chrome, Edge y Opera.
- Compatibilidad con el nuevo cifrado de cuentas de Bitwarden, usado por defecto en las cuentas nuevas.
- Los Sends pueden limitarse a personas concretas, verificadas con un código enviado por correo electrónico (requiere SMTP).
- Los miembros sujetos a la política de propiedad de los datos de la organización reciben su propia colección Mis elementos. Si la política ya estaba activada, desactívala y vuelve a activarla para crear estas colecciones.

**Antes de actualizar**

- Los clientes de Bitwarden 2026.12.0 y posteriores requieren esta actualización. Las cuentas creadas en 1.38.0 o migradas al cifrado V2 requieren Bitwarden 2026.10.1 o posterior.
- De forma predeterminada, Vaultwarden impide activar la política de recuperación de cuentas sin la política de organización única e impide desactivar esta última mientras la recuperación de cuentas esté activa.

[Notas completas de la versión](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0)`,
    de_DE: `Vaultwarden auf 1.38.0 aktualisiert.

**Sicherheit**

- Behebt zwei Schwachstellen mittlerer Schwere, bei Rollenänderungen im Admin-Bereich und bei der Anmeldung zur Kontowiederherstellung.

**Neuerungen**

- Anmeldung mit einem Passkey im Web-Tresor und in den Erweiterungen für Chrome, Edge und Opera.
- Unterstützung für die neuere Kontoverschlüsselung von Bitwarden, standardmäßig für neue Konten.
- Sends lassen sich auf bestimmte Personen beschränken, die sich mit einem per E-Mail gesendeten Code bestätigen (erfordert SMTP).
- Mitglieder, für die die Richtlinie zum Dateneigentum der Organisation gilt, erhalten eine eigene Sammlung „Meine Einträge“. Wenn die Richtlinie bereits aktiv war, deaktivieren Sie sie und aktivieren Sie sie erneut, um die Sammlungen zu erstellen.

**Vor dem Update**

- Bitwarden-Clients ab 2026.12.0 erfordern dieses Update. Konten, die unter 1.38.0 erstellt oder auf die V2-Verschlüsselung umgestellt wurden, erfordern Bitwarden 2026.10.1 oder neuer.
- Standardmäßig lässt sich die Richtlinie zur Kontowiederherstellung nur bei aktiver Einzelorganisationsrichtlinie einschalten. Mit dieser Standardeinstellung lässt sich die Einzelorganisationsrichtlinie nicht abschalten, solange die Kontowiederherstellung aktiv ist.

[Vollständige Versionshinweise](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0)`,
    pl_PL: `Zaktualizowano Vaultwarden do wersji 1.38.0.

**Bezpieczeństwo**

- Naprawia dwie podatności średniej wagi: w zmianach ról w panelu administracyjnym i w zapisie do odzyskiwania konta.

**Nowości**

- Logowanie kluczem dostępu (passkey) w sejfie internetowym oraz w rozszerzeniach Chrome, Edge i Opera.
- Obsługa nowszego szyfrowania kont Bitwarden, domyślnie używanego dla nowych kont.
- Wysyłki (Sends) można ograniczyć do wybranych osób, weryfikowanych kodem wysłanym e-mailem (wymaga SMTP).
- Członkowie objęci zasadą własności danych organizacji otrzymują własną kolekcję Moje elementy. Jeśli zasada była już włączona, wyłącz ją i włącz ponownie, aby utworzyć te kolekcje.

**Przed aktualizacją**

- Klienci Bitwarden w wersji 2026.12.0 i nowszej wymagają tej aktualizacji. Konta utworzone w wersji 1.38.0 lub zaktualizowane do szyfrowania V2 wymagają klienta Bitwarden w wersji 2026.10.1 lub nowszej.
- Domyślnie Vaultwarden blokuje włączenie zasady odzyskiwania konta bez zasady jednej organizacji oraz wyłączenie zasady jednej organizacji, gdy odzyskiwanie konta jest włączone.

[Pełne informacje o wydaniu](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0)`,
    fr_FR: `Vaultwarden mis à jour vers 1.38.0.

**Sécurité**

- Corrige deux vulnérabilités de gravité moyenne, dans les changements de rôle du panneau d’administration et dans l’inscription à la récupération de compte.

**Nouveautés**

- Connexion avec une clé d’accès (passkey) depuis le coffre web et les extensions Chrome, Edge et Opera.
- Prise en charge du nouveau chiffrement des comptes de Bitwarden, utilisé par défaut pour les nouveaux comptes.
- Les Sends peuvent être limités à des personnes précises, vérifiées par un code envoyé par e-mail (SMTP requis).
- Les membres soumis à la politique de propriété des données de l’organisation obtiennent leur propre collection Mes éléments. Si la politique était déjà activée, désactivez-la puis réactivez-la pour créer ces collections.

**Avant la mise à jour**

- Les clients Bitwarden 2026.12.0 et ultérieurs nécessitent cette mise à jour. Les comptes créés avec la version 1.38.0 ou passés au chiffrement V2 nécessitent Bitwarden 2026.10.1 ou une version ultérieure.
- Par défaut, Vaultwarden empêche d’activer la politique de récupération de compte sans la politique d’organisation unique et de désactiver cette dernière tant que la récupération de compte est active.

[Notes de version complètes](https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

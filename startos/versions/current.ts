import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.37.5:4',
  releaseNotes: {
    en_US:
      'Vaultwarden stops without waiting for a running health check to finish. Backing up to an existing target now deletes the website icons that older backups left there. Vaultwarden fetches icons again as needed.',
    es_ES:
      'Vaultwarden se detiene sin esperar a que termine una comprobación de estado en curso. Al hacer una copia de seguridad en un destino existente, ahora se eliminan los iconos de sitios web que dejaron allí copias anteriores. Vaultwarden vuelve a descargar los iconos cuando hace falta.',
    de_DE:
      'Vaultwarden wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten. Beim Sichern auf ein bestehendes Sicherungsziel werden nun die Website-Symbole gelöscht, die ältere Sicherungen dort hinterlassen haben. Vaultwarden lädt Symbole bei Bedarf erneut.',
    pl_PL:
      'Vaultwarden zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu. Utworzenie kopii zapasowej w istniejącej lokalizacji usuwa teraz ikony stron internetowych pozostawione tam przez wcześniejsze kopie. Vaultwarden w razie potrzeby pobiera ikony ponownie.',
    fr_FR:
      'Vaultwarden s’arrête sans attendre la fin d’une vérification d’état en cours. Une sauvegarde vers une destination existante supprime désormais les icônes de sites web laissées par d’anciennes sauvegardes. Vaultwarden télécharge à nouveau les icônes si nécessaire.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.37.5:3',
  releaseNotes: {
    en_US:
      'Backups leave out Vaultwarden’s cache of website icons. Copies made by earlier backups stay on the backup target.',
    es_ES:
      'Las copias de seguridad no incluyen la caché de iconos de sitios web de Vaultwarden. Las copias hechas por copias de seguridad anteriores permanecen en el destino.',
    de_DE:
      'Sicherungen enthalten den Zwischenspeicher für Website-Symbole von Vaultwarden nicht. Von früheren Sicherungen angelegte Kopien bleiben auf dem Sicherungsziel.',
    pl_PL:
      'Kopie zapasowe nie obejmują pamięci podręcznej ikon stron Vaultwarden. Kopie utworzone przez wcześniejsze kopie zapasowe pozostają w miejscu docelowym.',
    fr_FR:
      'Les sauvegardes n’incluent pas le cache des icônes de sites de Vaultwarden. Les copies faites par les sauvegardes précédentes restent sur la destination.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})

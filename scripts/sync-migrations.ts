/**
 * Script sécurisé d'audit et de synchronisation des migrations Paylix.
 *
 * Modes supportés :
 *   --mode=audit    (défaut) : inspecte l'état des migrations et des tables clés (lecture seule)
 *   --mode=dry-run           : simule l'ordre d'exécution des migrations en attente sans rien modifier
 *   --mode=apply             : applique les migrations manquantes dans des transactions individuelles
 *
 * Option de sécurité pour --mode=apply :
 *   --backup-confirmed       : confirme qu'une sauvegarde préalable a été réalisée
 *
 * Variables requises : DATABASE_URL
 */

import * as fs from 'fs'
import * as path from 'path'
import { Client } from 'pg'

type Mode = 'audit' | 'dry-run' | 'apply'

const args = process.argv.slice(2)
const modeArg = args.find((a) => a.startsWith('--mode='))?.split('=')[1] as Mode | undefined
const mode: Mode = modeArg && ['audit', 'dry-run', 'apply'].includes(modeArg) ? modeArg : 'audit'
const backupConfirmed = args.includes('--backup-confirmed')

const DATABASE_URL = process.env.DATABASE_URL
if (!DATABASE_URL) {
  console.error('❌ Variable DATABASE_URL manquante.')
  process.exit(1)
}

const EXPECTED_CORE_TABLES = [
  'tenants',
  'profiles',
  'user_memberships',
  'academic_years',
  'classes',
  'students',
  'fee_categories',
  'payments',
  'receipts',
  'audit_logs',
]

function hasDestructiveSql(sql: string): boolean {
  return /\b(DROP\s+DATABASE|DROP\s+TABLE|TRUNCATE\s+TABLE)\b/i.test(sql)
}

async function run() {
  const client = new Client({
    connectionString: DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  })

  try {
    await client.connect()
    console.log(`🔌 Connecté à PostgreSQL (mode: ${mode.toUpperCase()})`)

    // 1. Vérifier les tables existantes
    const { rows: tableRows } = await client.query<{ table_name: string }>(
      `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;`
    )
    const existingTables = new Set(tableRows.map((r) => r.table_name))
    const missingCoreTables = EXPECTED_CORE_TABLES.filter((t) => !existingTables.has(t))

    console.log(`📊 ${existingTables.size} table(s) détectée(s) dans le schéma public.`)
    if (missingCoreTables.length > 0) {
      console.warn(`⚠️  Tables cœur manquantes : ${missingCoreTables.join(', ')}`)
    } else {
      console.log('✅ Toutes les tables cœur attendues sont présentes.')
    }

    // 2. Lire l'historique _paylix_migrations et supabase_migrations.schema_migrations
    const appliedNames = new Set<string>()

    if (existingTables.has('_paylix_migrations')) {
      const { rows } = await client.query<{ name: string }>(`SELECT name FROM _paylix_migrations ORDER BY name;`)
      for (const r of rows) appliedNames.add(r.name)
      console.log(`📋 _paylix_migrations : ${rows.length} migration(s) enregistrée(s).`)
    } else {
      console.log('ℹ️  Table _paylix_migrations absente (sera créée en mode apply).')
    }

    try {
      const { rows: sbRows } = await client.query<{ version: string }>(
        `SELECT version FROM supabase_migrations.schema_migrations ORDER BY version;`
      )
      console.log(`📋 supabase_migrations.schema_migrations : ${sbRows.length} version(s) enregistrée(s).`)
    } catch {
      console.log('ℹ️  Schéma supabase_migrations non accessible ou absent.')
    }

    // 3. Lister les fichiers de migrations locaux
    const migrationsDir = path.join(process.cwd(), 'supabase', 'migrations')
    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort()

    const pending = files.filter((f) => !appliedNames.has(f))
    console.log(`📁 ${files.length} fichier(s) de migration locaux — ${pending.length} en attente selon _paylix_migrations.`)

    if (pending.length > 0) {
      console.log('\nMigrations en attente :')
      for (const file of pending) {
        const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8')
        const flag = hasDestructiveSql(sql) ? ' [⚠️ DESTRUCTIF]' : ''
        console.log(`  - ${file}${flag}`)
      }
    }

    if (mode === 'audit') {
      console.log('\n✅ Audit terminé (aucune modification effectuée).')
      return
    }

    if (mode === 'dry-run') {
      console.log('\n🧪 Simulation dry-run terminée : aucune requête SQL n’a été exécutée.')
      return
    }

    // Mode APPLY
    if (!backupConfirmed) {
      console.error(
        '\n🛑 Sécurité : veuillez confirmer la sauvegarde préalable avec --backup-confirmed avant --mode=apply.'
      )
      process.exit(1)
    }

    await client.query(`
      CREATE TABLE IF NOT EXISTS _paylix_migrations (
        name TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ DEFAULT NOW()
      );
    `)

    let appliedCount = 0
    for (const file of pending) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf-8')
      if (hasDestructiveSql(sql)) {
        console.error(`🛑 Arrêt de sécurité : ${file} contient une instruction destructive. Validation manuelle requise.`)
        process.exit(1)
      }

      console.log(`⏳ Application de ${file}...`)
      try {
        await client.query('BEGIN')
        await client.query(sql)
        await client.query(`INSERT INTO _paylix_migrations (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`, [file])
        await client.query('COMMIT')
        console.log(`✅ Appliquée : ${file}`)
        appliedCount++
      } catch (err) {
        await client.query('ROLLBACK')
        console.error(`❌ Échec sur ${file} (rollback effectué) :`, err)
        process.exit(1)
      }
    }

    console.log(`\n🎉 Synchronisation terminée : ${appliedCount} migration(s) appliquée(s).`)
  } finally {
    await client.end().catch(() => {})
  }
}

run().catch((err) => {
  console.error('❌ Erreur fatale :', err)
  process.exit(1)
})

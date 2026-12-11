import { openDB } from '../db';

export async function logAllTables(): Promise<void> {
    const db = await openDB();

    const tables = [
        'work_day',
        'pointing',
        'task_execution',
        'species_stock',
        'plot',
        'plot_capacity',
        'plotting',
        'germination',
        'plant_death',
        'nursery_incident',
        'nursery_observation'
    ];

    console.log('═══════════════ DEBUG DB ═══════════════');

    for (const table of tables) {
        const rows = await db.getAllAsync(`SELECT * FROM ${table}`);
        console.log(`\n📋 ${table.toUpperCase()} (${rows.length} ligne(s))`);
        if (rows.length > 0) {
        console.log(JSON.stringify(rows, null, 2));
        } else {
        console.log('  (vide)');
        }
    }

    console.log('\n═══════════════════════════════════════');
}
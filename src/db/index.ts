import * as SQLite from 'expo-sqlite';
import { ConfigService } from '../services/config.service';

let db: SQLite.SQLiteDatabase | null = null;
let isInitialized = false

export const openDB = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    await ConfigService.resetConfig();
    db = await SQLite.openDatabaseAsync('dryforest.db');
    await resetDB();
    await createTables(db);
    isInitialized = true;
  }
  return db;
};

export const createTables = async (database: SQLite.SQLiteDatabase): Promise<void> => {
  try {
    await database.execAsync('PRAGMA foreign_keys = OFF');

    // Création des tables
    const tables = [
      `CREATE TABLE IF NOT EXISTS role (
        id_role INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS site (
        id_site INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS person (
        id_person INTEGER PRIMARY KEY,
        last_name TEXT NOT NULL,
        first_name TEXT NOT NULL,
        id_role INTEGER NOT NULL,
        id_site INTEGER,
        FOREIGN KEY (id_role) REFERENCES role(id_role),
        FOREIGN KEY (id_site) REFERENCES site(id_site)
      );`,

      `CREATE TABLE IF NOT EXISTS users (
        id_user INTEGER PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        token TEXT DEFAULT NULL,
        expires_at TEXT DEFAULT NULL,
        id_person INTEGER NOT NULL UNIQUE,
        is_logged_in INTEGER DEFAULT 0 CHECK(is_logged_in IN (0,1)),
        FOREIGN KEY (id_person) REFERENCES person(id_person)
      );`,

      `CREATE TABLE IF NOT EXISTS species_type (
        id_species_type INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS species (
        id_species INTEGER PRIMARY KEY,
        mg_name TEXT,
        fr_name TEXT,
        en_name TEXT,
        scientific_name TEXT,
        density REAL NOT NULL,
        id_species_type INTEGER NOT NULL,
        FOREIGN KEY (id_species_type) REFERENCES species_type(id_species_type)
      );`,

      `CREATE TABLE IF NOT EXISTS severity (
        id_severity INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS work_day (
        uuid_work_day TEXT PRIMARY KEY,
        date_work_day TEXT NOT NULL,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_site INTEGER NOT NULL,
        FOREIGN KEY(id_site) REFERENCES site(id_site)
      );`,

      `CREATE TABLE IF NOT EXISTS pointing (
        uuid_pointing TEXT PRIMARY KEY,
        time_pointing TEXT NOT NULL,
        is_entry INTEGER NOT NULL CHECK (is_entry IN (0, 1)),
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_person INTEGER NOT NULL,
        uuid_work_day TEXT NOT NULL,
        FOREIGN KEY(id_person) REFERENCES person(id_person),
        FOREIGN KEY(uuid_work_day) REFERENCES work_day(uuid_work_day)
      );`,

      `CREATE TABLE IF NOT EXISTS task (
        id_task INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        input_type TEXT NOT NULL CHECK (input_type IN ('BOOLEAN','NUMBER','UNDEFINED'))
      );`,

      `CREATE TABLE IF NOT EXISTS task_execution (
        uuid_task_execution TEXT PRIMARY KEY,
        quantity INTEGER DEFAULT NULL,
        id_task INTEGER,
        uuid_work_day TEXT,
        description TEXT,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        FOREIGN KEY(id_task) REFERENCES task(id_task),
        FOREIGN KEY(uuid_work_day) REFERENCES work_day(uuid_work_day)
      );`,

      `CREATE TABLE IF NOT EXISTS species_stock (
        uuid_species_stock TEXT PRIMARY KEY,
        date_stock TEXT NOT NULL,
        quantity INTEGER NOT NULL, 
        is_in INTEGER NOT NULL CHECK (is_in IN (0, 1)),
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_site INTEGER NOT NULL,
        id_species INTEGER NOT NULL,
        FOREIGN KEY(id_site) REFERENCES site(id_site),
        FOREIGN KEY(id_species) REFERENCES species(id_species)
      );`,

      // `CREATE TABLE IF NOT EXISTS unit_type (
      //   id_unit_type INTEGER PRIMARY KEY,
      //   name TEXT NOT NULL
      // );`,

      // `CREATE TABLE IF NOT EXISTS material_type (
      //   id_material_type INTEGER PRIMARY KEY,
      //   name TEXT NOT NULL,
      //   id_unit_type INTEGER NOT NULL,
      //   FOREIGN KEY(id_unit_type) REFERENCES unit_type(id_unit_type)
      // );`,

      // `CREATE TABLE IF NOT EXISTS material_stock (
      //   uuid_material_stock TEXT PRIMARY KEY,
      //   date_stock TEXT NOT NULL,
      //   quantity REAL NOT NULL, 
      //   is_in INTEGER NOT NULL CHECK (is_in IN (0, 1)),
      //   created_at TEXT DEFAULT (datetime('now')),
      //   updated_at TEXT DEFAULT (datetime('now')),
      //   is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
      //   id_site INTEGER NOT NULL,
      //   id_material_type INTEGER NOT NULL,
      //   FOREIGN KEY(id_site) REFERENCES site(id_site),
      //   FOREIGN KEY(id_material_type) REFERENCES material_type(id_material_type)
      // );`,

      `CREATE TABLE IF NOT EXISTS pot (
        id_pot INTEGER PRIMARY KEY,
        size REAL NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS plot (
        uuid_plot TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        width REAL NOT NULL,
        length REAL NOT NULL,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_site INTEGER NOT NULL,
        FOREIGN KEY(id_site) REFERENCES site(id_site)
      );`,

      `CREATE TABLE IF NOT EXISTS plot_capacity (
        uuid_plot_capacity TEXT PRIMARY KEY,
        quantity INTEGER NOT NULL,
        is_active INTEGER DEFAULT 1 CHECK (is_active IN (0, 1)),
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_pot INTEGER NOT NULL,
        uuid_plot TEXT NOT NULL,
        FOREIGN KEY(id_pot) REFERENCES pot(id_pot),
        FOREIGN KEY(uuid_plot) REFERENCES plot(uuid_plot)
      );`,

      `CREATE TABLE IF NOT EXISTS plotting (
        uuid_plotting TEXT PRIMARY KEY,
        date_plotting TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        ranking INTEGER,
        is_active INTEGER DEFAULT 1 CHECK (is_active IN (0, 1)),
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        uuid_plot TEXT NOT NULL,
        id_species INTEGER NOT NULL,
        FOREIGN KEY(uuid_plot) REFERENCES plot(uuid_plot),
        FOREIGN KEY(id_species) REFERENCES species(id_species)
      );`,

      `CREATE TABLE IF NOT EXISTS germination (
        uuid_germination TEXT PRIMARY KEY,
        date_germination TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        is_end INTEGER DEFAULT 0 CHECK (is_end IN (0, 1)),
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        uuid_plotting TEXT NOT NULL,
        FOREIGN KEY(uuid_plotting) REFERENCES plotting(uuid_plotting)
      );`,

      `CREATE TABLE IF NOT EXISTS plant_death (
        uuid_plant_death TEXT PRIMARY KEY,
        date_plant_death TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        uuid_plotting TEXT NOT NULL,
        FOREIGN KEY(uuid_plotting) REFERENCES plotting(uuid_plotting)
      );`,

      `CREATE TABLE IF NOT EXISTS nursery_type_incident (
        id_nursery_type_incident INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS nursery_incident (
        uuid_nursery_incident TEXT PRIMARY KEY,
        datetime_incident TEXT NOT NULL,
        description TEXT,
        image TEXT,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_site INTEGER NOT NULL,
        id_user INTEGER NOT NULL,
        id_severity INTEGER NOT NULL,
        id_nursery_type_incident INTEGER NOT NULL,
        FOREIGN KEY(id_site) REFERENCES site(id_site),
        FOREIGN KEY(id_user) REFERENCES users(id_user),
        FOREIGN KEY(id_severity) REFERENCES severity(id_severity),
        FOREIGN KEY(id_nursery_type_incident) REFERENCES nursery_type_incident(id_nursery_type_incident)
      );`,

      `CREATE TABLE IF NOT EXISTS nursery_type_observation (
        id_nursery_type_observation INTEGER PRIMARY KEY,
        name TEXT NOT NULL
      );`,

      `CREATE TABLE IF NOT EXISTS nursery_observation (
        uuid_nursery_observation TEXT PRIMARY KEY,
        datetime_observation TEXT NOT NULL,
        description TEXT NOT NULL,
        image TEXT,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now')),
        is_synced INTEGER DEFAULT 0 CHECK (is_synced IN (0, 1)),
        id_site INTEGER NOT NULL,
        id_user INTEGER NOT NULL,
        id_nursery_type_observation INTEGER NOT NULL,
        FOREIGN KEY(id_nursery_type_observation) REFERENCES nursery_type_observation(id_nursery_type_observation),
        FOREIGN KEY(id_user) REFERENCES users(id_user),
        FOREIGN KEY(id_site) REFERENCES site(id_site)
      );`
    ];

    // Créer chaque table individuellement
    for (const tableSQL of tables) {
      await database.execAsync(tableSQL);
    }

    // Views
    const views = [
      `CREATE VIEW IF NOT EXISTS v_join_person AS
        SELECT
          p.*,
          r.name AS role_name
        FROM person p
        LEFT JOIN role r ON p.id_role = r.id_role
      ;`,

      `CREATE VIEW IF NOT EXISTS v_join_users AS
        SELECT
          u.*, 
          p.last_name, p.first_name, p.id_role, p.id_site, 
          r.name AS role_name
        FROM users u 
        LEFT JOIN person p ON u.id_person = p.id_person
        LEFT JOIN role r ON p.id_role = r.id_role
      ;`,

      `CREATE VIEW IF NOT EXISTS v_join_pointing AS
        SELECT
          pt.*,
          w.date_work_day,
          p.last_name,
          p.first_name
        FROM pointing pt
        INNER JOIN person p ON p.id_person = pt.id_person
        INNER JOIN work_day w ON w.uuid_work_day = pt.uuid_work_day
      ;`,

      `CREATE VIEW IF NOT EXISTS v_all_tasks AS
        SELECT
          te.uuid_task_execution AS referenced_uuid,
          w.date_work_day,
          t.name AS task_name,
          te.quantity,
          description
        FROM task_execution te
        INNER JOIN work_day w ON te.uuid_work_day = w.uuid_work_day
        INNER JOIN task t ON t.id_task = te.id_task

        UNION ALL

        SELECT
          NULL AS referenced_uuid,
          p.date_plotting AS date_work_day,
          'Semis' AS task_name,
          COALESCE(SUM(p.quantity), 0) AS quantity,
          NULL AS description
        FROM plotting p
        GROUP BY p.date_plotting

        UNION ALL

        SELECT
          NULL AS referenced_uuid,
          g.date_germination AS date_work_day,
          'Suivi de germination' AS task_name,
          COALESCE(SUM(g.quantity), 0) AS quantity,
          NULL AS description
        FROM germination g
        GROUP BY g.date_germination

        UNION ALL

        SELECT
          NULL AS referenced_uuid,
          d.date_plant_death AS date_work_day,
          'Suivi de plants morts' AS task_name,
          COALESCE(SUM(d.quantity), 0) AS quantity,
          NULL AS description
        FROM plant_death d
        GROUP BY d.date_plant_death
      ;`,

      `CREATE VIEW IF NOT EXISTS v_join_task_execution AS
        SELECT
          te.*,
          t.name AS task_name,
          w.date_work_day
        FROM task_execution te
        INNER JOIN task t ON t.id_task = te.id_task
        INNER JOIN work_day w ON w.uuid_work_day = te.uuid_work_day
      ;`,

      `CREATE VIEW IF NOT EXISTS v_join_plotting AS
        SELECT
          p.*,
          pl.uuid_plot as plot_uuid, 
          pl.name, 
          pl.width, 
          pl.length, 
          pl.id_site,
          s.id_species as species_id, 
          s.mg_name, 
          s.fr_name, 
          s.en_name, 
          s.scientific_name, 
          s.density, 
          s.id_species_type
        FROM plotting p 
        INNER JOIN species s ON p.id_species = s.id_species 
        INNER JOIN plot pl ON pl.uuid_plot = p.uuid_plot
      ;`,

      `CREATE VIEW IF NOT EXISTS v_join_incident AS
        SELECT
          i.*, 
          s.name AS severity_name, 
          t.name AS type_name
        FROM nursery_incident i 
        LEFT JOIN severity s ON s.id_severity = i.id_severity
        LEFT JOIN nursery_type_incident t ON t.id_nursery_type_incident = i.id_nursery_type_incident
      ;`,

      `CREATE VIEW IF NOT EXISTS v_join_observation AS
        SELECT
          o.*, 
          t.name AS type_name
        FROM nursery_observation o 
        LEFT JOIN nursery_type_observation t ON t.id_nursery_type_observation = o.id_nursery_type_observation
      ;`,

      `CREATE VIEW IF NOT EXISTS v_species_stock AS
        SELECT 
          s.id_species,
          s.mg_name,
          s.fr_name,
          s.en_name,
          s.scientific_name,
          s.density,
          s.id_species_type,
          (COALESCE(SUM(CASE WHEN st.is_in = 1 THEN st.quantity ELSE 0 END), 0) -
          COALESCE(SUM(CASE WHEN st.is_in = 0 THEN st.quantity ELSE 0 END), 0)) AS stock_quantity
        FROM species s
        LEFT JOIN species_stock st ON s.id_species = st.id_species
        GROUP BY s.id_species, s.mg_name, s.fr_name, s.en_name, s.scientific_name, s.density, s.id_species_type
        HAVING stock_quantity > 0
      ;`,

      `CREATE VIEW IF NOT EXISTS v_stat_plotting AS
        SELECT
          p.uuid_plotting,
          p.quantity,
          COALESCE(SUM(g.quantity), 0) AS total_germinated,
          COALESCE(SUM(d.quantity), 0) AS total_dead,
          (p.quantity - COALESCE(SUM(g.quantity), 0)) AS total_not_germinated,
          (COALESCE(SUM(g.quantity), 0) - COALESCE(SUM(d.quantity), 0)) AS total_surviving
        FROM plotting p 
        LEFT JOIN germination g ON p.uuid_plotting = g.uuid_plotting
        LEFT JOIN plant_death d ON p.uuid_plotting = d.uuid_plotting
        WHERE p.is_active = 1
        GROUP BY p.uuid_plotting
      ;`,

      `CREATE VIEW IF NOT EXISTS v_plot_status AS
        SELECT
          p.*,
          CASE 
            WHEN EXISTS (
              SELECT 1 FROM plotting pt 
              WHERE pt.uuid_plot = p.uuid_plot AND pt.is_active = 1
            ) THEN 'ACTIVE' 
            ELSE 'INACTIVE' 
          END as status
        FROM plot p
      ;`,

      `CREATE VIEW IF NOT EXISTS v_plot_active_death AS
        SELECT
          p.*
        FROM plot p
        WHERE EXISTS (
          SELECT 1 FROM plotting pt
          INNER JOIN germination g ON g.uuid_plotting = pt.uuid_plotting
          WHERE pt.uuid_plot = p.uuid_plot 
          AND pt.is_active = 1
        )
      ;`,

      `CREATE VIEW IF NOT EXISTS v_plot_capacity AS
        SELECT
          p.uuid_plot,
          p.name,
          p.width,
          p.length,
          p.created_at,
          p.updated_at,
          p.is_synced,
          p.id_site,
          COALESCE(pc.quantity, 0) AS capacity,
          COALESCE(SUM(pt.quantity), 0) AS used_capacity,
          (COALESCE(pc.quantity, 0) - COALESCE(SUM(pt.quantity), 0)) AS free_capacity
        FROM plot p
        LEFT JOIN plot_capacity pc ON pc.uuid_plot = p.uuid_plot AND pc.is_active = 1
        LEFT JOIN plotting pt ON pt.uuid_plot = pc.uuid_plot AND pt.is_active = 1
        GROUP BY p.uuid_plot
      ;`,

      `CREATE VIEW IF NOT EXISTS v_capacity_total AS
        SELECT
          COUNT(p.uuid_plot) AS total_plot,
          COALESCE(SUM(c.quantity), 0) AS total_capacity
        FROM plot p
        LEFT JOIN (
          SELECT 
            uuid_plot,
            quantity
          FROM plot_capacity
          WHERE is_active = 1
        ) c ON p.uuid_plot = c.uuid_plot
      ;`,

      `CREATE VIEW IF NOT EXISTS v_total_species_type AS
        SELECT
          t.id_species_type,
          t.name,
          COUNT(DISTINCT s.id_species) AS count_total,
          (COALESCE(SUM(g.total_germinated), 0) - COALESCE(SUM(d.total_dead), 0)) AS quantity_total
        FROM species_type t
        LEFT JOIN species s ON t.id_species_type = s.id_species_type
        INNER JOIN plotting p ON p.id_species = s.id_species AND p.is_active = 1
        LEFT JOIN (
          SELECT uuid_plotting, SUM(quantity) as total_germinated 
          FROM germination 
          GROUP BY uuid_plotting
        ) g ON g.uuid_plotting = p.uuid_plotting
        LEFT JOIN (
          SELECT uuid_plotting, SUM(quantity) as total_dead 
          FROM plant_death 
          GROUP BY uuid_plotting
        ) d ON d.uuid_plotting = p.uuid_plotting
        GROUP BY t.id_species_type, t.name;
      ;`,

      `CREATE VIEW IF NOT EXISTS v_stat_species AS
        SELECT
          s.id_species,
          s.mg_name,
          s.fr_name,
          s.en_name,
          s.scientific_name,
          COALESCE(SUM(p.quantity), 0) AS qty_plotting,
          COALESCE(SUM(g.total_germinated), 0) AS qty_germ,
          (COALESCE(SUM(p.quantity), 0) - COALESCE(SUM(g.total_germinated), 0)) AS qty_not_germ,
          CASE
            WHEN COALESCE(SUM(p.quantity), 0) > 0
            THEN ROUND((COALESCE(SUM(g.total_germinated), 0) * 100.0 / COALESCE(SUM(p.quantity), 0)), 2)
            ELSE 0
          END AS germ_rate,
          (COALESCE(SUM(g.total_germinated), 0) - COALESCE(SUM(d.total_dead), 0)) AS qty_growing,
          COALESCE(SUM(d.total_dead), 0) AS qty_dead,
          CASE
            WHEN COALESCE(SUM(g.total_germinated), 0) > 0
            THEN ROUND(((COALESCE(SUM(g.total_germinated), 0) - COALESCE(SUM(d.total_dead), 0)) * 100.0 / COALESCE(SUM(g.total_germinated), 0)), 2)
            ELSE 0
          END AS survival_rate
        FROM species s 
        INNER JOIN plotting p ON p.id_species = s.id_species AND p.is_active = 1
        LEFT JOIN (
          SELECT uuid_plotting, SUM(quantity) as total_germinated 
          FROM germination 
          GROUP BY uuid_plotting
        ) g ON g.uuid_plotting = p.uuid_plotting
        LEFT JOIN (
          SELECT uuid_plotting, SUM(quantity) as total_dead 
          FROM plant_death 
          GROUP BY uuid_plotting
        ) d ON d.uuid_plotting = p.uuid_plotting
        GROUP BY s.id_species;
      ;`,

      `CREATE VIEW IF NOT EXISTS v_plot_active_germination AS
        SELECT
          p.uuid_plot,
          p.name,
          p.width,
          p.length,
          p.created_at,
          p.updated_at,
          p.is_synced,
          p.id_site
        FROM plot p
        WHERE EXISTS (
          SELECT 1
          FROM plotting pt 
          WHERE pt.uuid_plot = p.uuid_plot AND pt.is_active = 1
        ) 
        AND NOT EXISTS (
          SELECT 1
          FROM plotting pt
          JOIN germination g ON pt.uuid_plotting = g.uuid_plotting
          WHERE pt.uuid_plot = p.uuid_plot
          AND pt.is_active = 1
          AND g.is_end = 1
        )
      ;`
    ];

    for (const view of views) {
      await database.execAsync(view);
    };

    // Données par défaut
    const defaultData = [
      // `INSERT OR IGNORE INTO role (id_role, name) VALUES (1, 'Admin');`,
      // `INSERT OR IGNORE INTO role (id_role, name) VALUES (2, 'Pépinieriste');`,

      // `INSERT OR IGNORE INTO site (id_site, name) VALUES (1, 'Antanety Bemasoandro');`,
      
      // `INSERT OR IGNORE INTO person (id_person, last_name, first_name, id_role, id_site) VALUES (1, 'RABEZAKARISON', 'Nancy', 1, 1);`,
      // `INSERT OR IGNORE INTO person (id_person, last_name, first_name, id_role, id_site) VALUES (2, 'RAMANAMIHAJA', 'Voahary', 1, 1);`,
      
      // `INSERT OR IGNORE INTO users (id_user, username, token, expires_at, id_person) VALUES (1, 'ADM0001', 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJBRE0wMDAxIiwiaWF0IjoxNzYxMzM5OTE2LCJleHAiOjE3NjE0MjYzMTZ9.9GyBVsU4SqbmSwYHvz5svincWORIjdoGJeC1awR9wNM', '2025-10-26T00:05:16', 1);`,
      
      `INSERT OR IGNORE INTO task (id_task, name, input_type) VALUES (1, 'Remplissage de pot', 'NUMBER');`,
      `INSERT OR IGNORE INTO task (id_task, name, input_type) VALUES (2, 'Arrosage', 'BOOLEAN');`,
      `INSERT OR IGNORE INTO task (id_task, name, input_type) VALUES (3, 'Reclassement', 'BOOLEAN');`,
      `INSERT OR IGNORE INTO task (id_task, name, input_type) VALUES (4, 'Autre', 'UNDEFINIED');`,
      
      `INSERT OR IGNORE INTO species_type (id_species_type, name) VALUES (1, 'Autochtone');`,
      `INSERT OR IGNORE INTO species_type (id_species_type, name) VALUES (2, 'Non-Autochtone');`,
      
      `INSERT OR IGNORE INTO species (id_species, mg_name, fr_name, en_name, scientific_name, density, id_species_type) VALUES (1, 'Baobab', 'Baobab de Madagascar', 'Madagascar Baobab', 'Adansonia za', 0.8, 1);`,
      `INSERT OR IGNORE INTO species (id_species, mg_name, fr_name, en_name, scientific_name, density, id_species_type) VALUES (2, 'Katrafay', 'Katrafay', 'Katrafay', 'Cedrelopsis grevei', 1.2, 1);`,
      `INSERT OR IGNORE INTO species (id_species, mg_name, fr_name, en_name, scientific_name, density, id_species_type) VALUES (3, 'Hazomalany', 'Bois de rose', 'Rosewood', 'Dalbergia baronii', 1.0, 1);`,
      `INSERT OR IGNORE INTO species (id_species, mg_name, fr_name, en_name, scientific_name, density, id_species_type) VALUES (4, 'Acacia', 'Acacia', 'Acacia', 'Acacia mangium', 1.1, 2);`,
      `INSERT OR IGNORE INTO species (id_species, mg_name, fr_name, en_name, scientific_name, density, id_species_type) VALUES (5, 'Eucalyptus', 'Eucalyptus', 'Eucalyptus', 'Eucalyptus robusta', 1.3, 2);`,
      
      `INSERT OR IGNORE INTO pot (id_pot, size) VALUES (1, 7);`,
      `INSERT OR IGNORE INTO pot (id_pot, size) VALUES (2, 9);`,

      `INSERT OR IGNORE INTO severity (id_severity, name) VALUES (1, 'Faible');`,
      `INSERT OR IGNORE INTO severity (id_severity, name) VALUES (2, 'Moyen');`, 
      `INSERT OR IGNORE INTO severity (id_severity, name) VALUES (3, 'Grave');`,

      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (1, 'Attaque de ravageurs');`,
      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (2, 'Maladie fongique');`,
      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (3, 'Problème d''irrigation');`,
      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (4, 'Dégâts climatiques');`,
      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (5, 'Vandalisme');`,
      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (6, 'Défaillance équipement');`,
      `INSERT OR IGNORE INTO nursery_type_incident (id_nursery_type_incident, name) VALUES (7, 'Autre');`,

      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (1, 'Croissance normale');`,
      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (2, 'Floraison précoce');`,
      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (3, 'Début de fructification');`,
      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (4, 'Besoin en eau');`,
      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (5, 'État sanitaire excellent');`,
      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (6, 'Observation particulière');`,
      `INSERT OR IGNORE INTO nursery_type_observation (id_nursery_type_observation, name) VALUES (7, 'Autre');`,
    ];

    // Insérer chaque donnée individuellement
    for (const dataSQL of defaultData) {
      await database.execAsync(dataSQL);
    }

    console.log('Toutes les tables ont été créées avec succès');
  } 
  catch (error) {
    console.error('Erreur lors de la création des tables:', error);
    throw error;
  } 
  finally {
    await database.execAsync('PRAGMA foreign_keys = ON');
  }
};

export const closeDB = async (): Promise<void> => {
  if (db) {
    await db.closeAsync();
    db = null;
    isInitialized = false;
  }
};

export const resetDB = async (): Promise<void> => {
  if (!db) {
    throw new Error('Database must be opened before reset');
  }
  
  try {
    await db.execAsync('PRAGMA foreign_keys = OFF');

    const tables = [
      'nursery_observation', 'nursery_type_observation',
      'nursery_incident', 'nursery_type_incident',
      'plant_death', 'germination', 'plotting', 'plot_capacity', 'plot',
      'species_stock', 'task_execution', 'task', 'pointing', 'work_day',
      'users', 'person', 'species', 'species_type', 'severity',
      'pot', 'site', 'role'
    ];

    for (const table of tables) {
      await db.execAsync(`DROP TABLE IF EXISTS ${table}`);
    }

    const views = [
      'v_join_person', 'v_join_users', 'v_join_pointing',
      'v_all_tasks', 'v_join_task_execution', 'v_join_plotting', 'v_join_incident', 
      'v_join_observation', 'v_species_stock', 'v_stat_plotting', 'v_plot_status', 
      'v_plot_active_death', 'v_plot_capacity', 'v_capacity_total', 'v_total_species_type', 
      'v_stat_species', 'v_plot_active_germination'
    ]

    for (const view of views) {
      await db.execAsync(`DROP VIEW IF EXISTS ${view}`);
    }

    isInitialized = false;
    console.log('Base de données réinitialisée avec succès');
  } catch (error) {
    console.error('Erreur lors de la réinitialisation:', error);
    throw error;
  } finally {
    await db.execAsync('PRAGMA foreign_keys = ON');
  }
};

export const getDBStatus = (): { isOpen: boolean; isInitialized: boolean } => {
  return {
    isOpen: db !== null,
    isInitialized
  };
};
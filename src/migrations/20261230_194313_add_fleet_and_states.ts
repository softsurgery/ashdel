import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN
    CREATE TYPE "public"."enum_trucks_status" AS ENUM('active', 'maintenance', 'out_of_service', 'inactive');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_trucks_equipment_type" AS ENUM('sleeper_cab', 'day_cab', 'dry_van_tractor', 'flatbed', 'reefer');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_trucks_ownership_type" AS ENUM('company_owned', 'leased', 'owner_operator');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_trucks_home_terminal" AS ENUM('Orland Park, IL', 'Houston, TX', 'OTR / Flexible');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_drivers_status" AS ENUM('active', 'onboarding', 'on_leave', 'inactive');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_drivers_employment_type" AS ENUM('Company Driver (W-2)', 'Owner-Operator');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_drivers_home_terminal" AS ENUM('Orland Park, IL', 'Houston, TX', 'OTR / Flexible');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    CREATE TYPE "public"."enum_drivers_primary_endorsement" AS ENUM('Standard CDL-A', 'TWIC Card', 'Tanker (N/T)', 'Doubles/Triples (T)');
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  CREATE TABLE IF NOT EXISTS "states" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_active" boolean DEFAULT true,
  	"name" varchar NOT NULL,
  	"code" varchar NOT NULL,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "drivers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_drivers_status" DEFAULT 'active' NOT NULL,
  	"photo_id" integer,
  	"full_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"employment_type" "enum_drivers_employment_type" NOT NULL,
  	"home_terminal" "enum_drivers_home_terminal",
  	"hire_date" timestamp(3) with time zone,
  	"application_id" integer,
  	"cdl_number" varchar NOT NULL,
  	"cdl_state_id" integer NOT NULL,
  	"cdl_expiry" timestamp(3) with time zone,
  	"primary_endorsement" "enum_drivers_primary_endorsement",
  	"medical_card_expiry" timestamp(3) with time zone,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE IF NOT EXISTS "trucks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_trucks_status" DEFAULT 'active' NOT NULL,
  	"unit_number" varchar NOT NULL,
  	"vin" varchar,
  	"license_plate" varchar,
  	"plate_state_id" integer,
  	"make" varchar NOT NULL,
  	"model" varchar NOT NULL,
  	"year" numeric,
  	"equipment_type" "enum_trucks_equipment_type",
  	"ownership_type" "enum_trucks_ownership_type" DEFAULT 'company_owned',
  	"home_terminal" "enum_trucks_home_terminal",
  	"assigned_driver_id" integer,
  	"odometer_miles" numeric,
  	"last_inspection_date" timestamp(3) with time zone,
  	"registration_expiry" timestamp(3) with time zone,
  	"insurance_expiry" timestamp(3) with time zone,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "trucks_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "drivers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "states_id" integer;

  DO $$ BEGIN
    ALTER TABLE "trucks" ADD CONSTRAINT "trucks_plate_state_id_states_id_fk" FOREIGN KEY ("plate_state_id") REFERENCES "public"."states"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "trucks" ADD CONSTRAINT "trucks_assigned_driver_id_drivers_id_fk" FOREIGN KEY ("assigned_driver_id") REFERENCES "public"."drivers"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "drivers" ADD CONSTRAINT "drivers_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "drivers" ADD CONSTRAINT "drivers_application_id_driver_applications_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."driver_applications"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "drivers" ADD CONSTRAINT "drivers_cdl_state_id_states_id_fk" FOREIGN KEY ("cdl_state_id") REFERENCES "public"."states"("id") ON DELETE set null ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_trucks_fk" FOREIGN KEY ("trucks_id") REFERENCES "public"."trucks"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_drivers_fk" FOREIGN KEY ("drivers_id") REFERENCES "public"."drivers"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  DO $$ BEGIN
    ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_states_fk" FOREIGN KEY ("states_id") REFERENCES "public"."states"("id") ON DELETE cascade ON UPDATE no action;
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;

  CREATE UNIQUE INDEX IF NOT EXISTS "trucks_unit_number_idx" ON "trucks" USING btree ("unit_number");
  CREATE UNIQUE INDEX IF NOT EXISTS "trucks_vin_idx" ON "trucks" USING btree ("vin");
  CREATE INDEX IF NOT EXISTS "trucks_plate_state_idx" ON "trucks" USING btree ("plate_state_id");
  CREATE INDEX IF NOT EXISTS "trucks_assigned_driver_idx" ON "trucks" USING btree ("assigned_driver_id");
  CREATE INDEX IF NOT EXISTS "trucks_updated_at_idx" ON "trucks" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "trucks_created_at_idx" ON "trucks" USING btree ("created_at");

  CREATE INDEX IF NOT EXISTS "drivers_photo_idx" ON "drivers" USING btree ("photo_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "drivers_email_idx" ON "drivers" USING btree ("email");
  CREATE INDEX IF NOT EXISTS "drivers_application_idx" ON "drivers" USING btree ("application_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "drivers_cdl_number_idx" ON "drivers" USING btree ("cdl_number");
  CREATE INDEX IF NOT EXISTS "drivers_cdl_state_idx" ON "drivers" USING btree ("cdl_state_id");
  CREATE INDEX IF NOT EXISTS "drivers_updated_at_idx" ON "drivers" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "drivers_created_at_idx" ON "drivers" USING btree ("created_at");

  CREATE UNIQUE INDEX IF NOT EXISTS "states_name_idx" ON "states" USING btree ("name");
  CREATE UNIQUE INDEX IF NOT EXISTS "states_code_idx" ON "states" USING btree ("code");
  CREATE INDEX IF NOT EXISTS "states_updated_at_idx" ON "states" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "states_created_at_idx" ON "states" USING btree ("created_at");

  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_trucks_id_idx" ON "payload_locked_documents_rels" USING btree ("trucks_id");
  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_drivers_id_idx" ON "payload_locked_documents_rels" USING btree ("drivers_id");
  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_states_id_idx" ON "payload_locked_documents_rels" USING btree ("states_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_trucks_fk";
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_drivers_fk";
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_states_fk";

  DROP INDEX IF EXISTS "payload_locked_documents_rels_trucks_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_drivers_id_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_states_id_idx";

  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "trucks_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "drivers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "states_id";

  DROP TABLE IF EXISTS "trucks" CASCADE;
  DROP TABLE IF EXISTS "drivers" CASCADE;
  DROP TABLE IF EXISTS "states" CASCADE;

  DROP TYPE IF EXISTS "public"."enum_trucks_status";
  DROP TYPE IF EXISTS "public"."enum_trucks_equipment_type";
  DROP TYPE IF EXISTS "public"."enum_trucks_ownership_type";
  DROP TYPE IF EXISTS "public"."enum_trucks_home_terminal";
  DROP TYPE IF EXISTS "public"."enum_drivers_status";
  DROP TYPE IF EXISTS "public"."enum_drivers_employment_type";
  DROP TYPE IF EXISTS "public"."enum_drivers_home_terminal";
  DROP TYPE IF EXISTS "public"."enum_drivers_primary_endorsement";`)
}

import * as migration_20261230_194313_add_fleet_and_states from './20261230_194313_add_fleet_and_states';

export const migrations = [
  {
    up: migration_20261230_194313_add_fleet_and_states.up,
    down: migration_20261230_194313_add_fleet_and_states.down,
    name: '20261230_194313_add_fleet_and_states'
  },
];

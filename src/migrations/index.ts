import * as migration_20261230_194313_add_fleet_and_states from './20261230_194313_add_fleet_and_states';
import * as migration_20261231_183054_remove_testimonials from './20261231_183054_remove_testimonials';

export const migrations = [
  {
    up: migration_20261230_194313_add_fleet_and_states.up,
    down: migration_20261230_194313_add_fleet_and_states.down,
    name: '20261230_194313_add_fleet_and_states',
  },
  {
    up: migration_20261231_183054_remove_testimonials.up,
    down: migration_20261231_183054_remove_testimonials.down,
    name: '20261231_183054_remove_testimonials'
  },
];

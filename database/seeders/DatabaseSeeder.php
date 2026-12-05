<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'username' => 'Tawfek',
            'nickname' => 'Tawfek',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);
        User::factory()->create([
            'username' => 'Johnny',
            'nickname' => 'Johnny',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Dany',
            'nickname' => 'Dany',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Minoss',
            'nickname' => 'Minoss',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Taim',
            'nickname' => 'Taim',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Antonious',
            'nickname' => 'Antonious',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Badee3',
            'nickname' => 'Badee3',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Peter',
            'nickname' => 'Peter',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Ivan',
            'nickname' => 'Ivan',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Ehab',
            'nickname' => 'Ehab',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'George',
            'nickname' => 'George',
            'password' => bcrypt('password'),
        ]);
        User::factory()->create([
            'username' => 'Andrew',
            'nickname' => 'Andrew',
            'password' => bcrypt('password'),
        ]);

        $gameSettings = \App\Models\GameSetting::first();
        $gameSettings->spinning_enabled = true;
        $gameSettings->save();
    }
}

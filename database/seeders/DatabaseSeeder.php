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
            'username' => 'BestUsernameEver',
            'nickname' => 'Tawfek',
            'password' => bcrypt('BestPasswordEverLOL'),
            'is_admin' => true,
        ]);
        User::factory()->create([
            'username' => 'SecondaryIT',
            'nickname' => 'Johnny',
            'password' => bcrypt('password'),
            'tried_passwords' => json_encode([false, false, false, false, false, false, false]),
        ]);
        User::factory()->create([
            'username' => 'ManUniLover',
            'nickname' => 'Dany',
            'password' => bcrypt('I-aM-GaY-I-lOvE-pEnIs-AnD-MaNuNi'),
        ]);
        User::factory()->create([
            'username' => 'Mr.Cake69',
            'nickname' => 'Minoss',
            'password' => bcrypt('MareenIsMyHome'),
        ]);
        User::factory()->create([
            'username' => 'Who Is 3ammak',
            'nickname' => 'Taim',
            'password' => bcrypt('ShingekiNoKyojin'),
        ]);
        User::factory()->create([
            'username' => 'th!$ !$ A ^ery $tr0ng Pa$$w0rd',
            'nickname' => 'Antonious',
            'password' => bcrypt('antonious'),
        ]);
        User::factory()->create([
            'username' => 'Mouhammara',
            'nickname' => 'Badee3',
            'password' => bcrypt('XOisTheBest'),
        ]);
        User::factory()->create([
            'username' => 'AdabiLiterature',
            'nickname' => 'Peter',
            'password' => bcrypt('idontlikenumbers'),
        ]);
        User::factory()->create([
            'username' => 'ܐܝܒܢ',
            'nickname' => 'Ivan',
            'password' => bcrypt('ܙܥܘܪܲܝ ܗܲܝܡܵܢܘܼܬܵܐ'),
        ]);
        User::factory()->create([
            'username' => 'They/Them',
            'nickname' => 'Ehab',
            'password' => bcrypt('HowMuchWoodWouldAWoodChuckChuckIfAWoodChuckCouldChuckWood'),
        ]);
        User::factory()->create([
            'username' => 'Roma',
            'nickname' => 'George',
            'password' => bcrypt('https://youtube.com/@mali-roma?si=Bxu248M217EW31un'),
        ]);
        User::factory()->create([
            'username' => 'ArakAddict',
            'nickname' => 'Andrew',
            'password' => bcrypt('kaskonyashabab'),
        ]);
        User::factory()->create([
            'username' => 'John Money',
            'nickname' => 'GeorgeA',
            'password' => bcrypt('Delandistrogene moxeparvovec-rokl'),
        ]);
        User::factory()->create([
            'username' => 'TeethMuncher420',
            'nickname' => 'Ward',
            'password' => bcrypt('Mmmmmmmm'),
        ]);

        // User::factory()->create([
        //     'username' => 'Tawfek',
        //     'nickname' => 'Tawfek',
        //     'password' => bcrypt('password'),
        //     'is_admin' => true,
        // ]);
        // User::factory()->create([
        //     'username' => 'Johnny',
        //     'nickname' => 'Johnny',
        //     'password' => bcrypt('password'),
        //     'tried_passwords' => json_encode([false, false, false, false, false, false, false]),
        // ]);
        // User::factory()->create([
        //     'username' => 'Dany',
        //     'nickname' => 'Dany',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Minoss',
        //     'nickname' => 'Minoss',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Taim',
        //     'nickname' => 'Taim',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Antonious',
        //     'nickname' => 'Antonious',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Badee3',
        //     'nickname' => 'Badee3',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Peter',
        //     'nickname' => 'Peter',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Ivan',
        //     'nickname' => 'Ivan',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Ehab',
        //     'nickname' => 'Ehab',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'George',
        //     'nickname' => 'George',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Andrew',
        //     'nickname' => 'Andrew',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'Ward',
        //     'nickname' => 'Ward',
        //     'password' => bcrypt('password'),
        // ]);
        // User::factory()->create([
        //     'username' => 'GeorgeA',
        //     'nickname' => 'GeorgeA',
        //     'password' => bcrypt('password'),
        // ]);

        $gameSettings = \App\Models\GameSetting::first();
        $gameSettings->spinning_enabled = true;
        $gameSettings->save();
    }
}

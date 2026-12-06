<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $validated = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $messages = [
            'Tawfek' => "Welcome Tawfek",
            'Johnny' => "Welcome Johnny",
            // 'Johnny' => "You passed my pop quiz? I almost can't believe it.",
            'Dany' => "Welcome to the brainless Man United fan who stood out, watch out from the relegation tho.",
            'Minoss' => "Welcome Minoss! Who makes everything like a piece of cake!",
            'Taim' => "Eyyyyyooo TaiMo0oRzz",
            'Antonious' => "The compiler has arrived. Give us a feedback after having your own experience ;)",
            'Badee3' => "Welcome our Russian Darbuka Player. We are vehemently apologetic that we couldn't procure the necessary resources to implement Arabic as a locale. We sincerely hope that's not much of a bother.",
            'Peter' => "Welcome يا أدبي.",
            'Andrew' => "There he is! The Oud, the Maestro, and the overtime pro.",
            'George' => "The original Eminem is here! Welcome buddy!",
            'Ivan' => "Hallelujah! The music database and the scout's best supervisor.",
            'Ehab' => "Welcome! The white wine and the karaoke's late nights master!",
            'Ward' => "Welcome, Semi-Part-Pseudo-Doctor",
            'GeorgeA' => "The Prodigal Son returns"
        ];

        $user = User::where('username', $validated['username'])
            ->first();

        if (env('ENABLED', false)) {
            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && $validated['password'] == 'password') {
                $user->tried_passwords = json_encode([true, false, false, false, false, false, false]);
                $user->save();
                return response()->json([
                    'message' => 'Your password has been changed. To know what your password is, solve the following riddle: What belongs to you, but other people use it way more than you do? Write the solution of the riddle instead of your password (e.g. { \'username\' => \'SecondaryIT\', \'password\' => \'solution\', })',
                ], 403);
            }
            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && $validated['password'] == 'solution') {
                $user->tried_passwords = json_encode([true, true, false, false, false, false, false]);
                $user->save();
                return response()->json([
                    'message' => 'Don\'t try to be sly.'
                ], 403);
            }
            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && str_replace(' ', '', strtolower($validated['password'])) == 'yourname') {
                $user->tried_passwords = json_encode([true, true, true, false, false, false, false]);
                $user->save();
                return response()->json([
                    'message' => 'Good Job, you\'ve passed round 1. Now answer the following riddle: What word is spelled incorrectly in every single dictionary?',
                ], 403);
            }

            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && str_replace(' ', '', strtolower($validated['password'])) == 'incorrectly') {
                $user->tried_passwords = json_encode([true, true, true, true, false, false, false]);
                $user->save();
                return response()->json([
                    'message' => 'You\'re doing amazing! Next up, solve the following integral: ∫ e^(x²) dx',
                ], 403);
            }

            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && str_replace(' ', '', strtolower($validated['password'])) == 'undefined') {
                $user->tried_passwords = json_encode([true, true, true, true, true, false, false]);
                $user->save();
                return response()->json([
                    'message' => 'You are SOOOOOO smart. Next assignment is just for you: Type the exact phobia of long words',
                ], 403);
            }

            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && str_replace(' ', '', strtolower($validated['password'])) == 'hippopotomonstrosesquipedaliophobia') {
                $user->tried_passwords = json_encode([true, true, true, true, true, true, false]);
                $user->save();
                return response()->json([
                    'message' => 'Almost There!. Finally, write the full legal name of the longest-named place in the world (85 letters, located in New Zealand)',
                ], 403);
            }

            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && $validated['password'] == 'taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu') {
                return response()->json([
                    'message' => 'You should\'ve captilized the name, try again',
                ], 403);
            }

            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && $validated['password'] == 'Taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu') {
                $user->tried_passwords = json_encode([true, true, true, true, true, true, true]);
                $user->save();
                return response()->json([
                    'message' => 'Congratulations Johnny, you\'ve completed the challenge! Your password is: Password',
                ], 200);
            }

            if ($user && ($user->username == 'SecondaryIT' || $user->username == 'Johnny') && $validated['password'] == 'Password' && json_decode($user->tried_passwords) == [true, true, true, true, true, true, true]) {
                $token = $user->createToken('flutter-app')->plainTextToken;

                $user->remember_token = $token;
                $user->save();

                return response()->json([
                    'message' => 'Login successful',
                    'token' => $token,

                    'user' => [
                        'id' => $user->id,
                        'username' => $user->username,
                        'nickname' => $user->nickname,
                        'got_gift' => $user->got_gift,
                    ],

                    'custom_message' => $messages[$user->nickname] ?? 'Welcome user',
                ]);
            }
        }


        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'message' => 'Invalid username or password.',
            ], 401);
        }

        if (! $user->is_active) {
            return response()->json([
                'message' => 'Your account has been disabled.',
            ], 403);
        }

        $token = $user->createToken('flutter-app')->plainTextToken;

        $user->remember_token = $token;
        $user->save();

        return response()->json([
            'message' => 'Login successful',
            'token' => $token,

            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'nickname' => $user->nickname,
                'got_gift' => $user->got_gift,
            ],

            'custom_message' => $messages[$user->nickname] ?? 'Welcome user',
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        $request->user()->remember_token = null;
        $request->user()->save();

        return response()->json([
            'message' => 'Logged out successfully',
        ]);
    }
}

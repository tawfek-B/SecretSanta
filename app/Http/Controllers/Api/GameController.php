<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GameSetting;
use App\Models\Spin;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class GameController extends Controller
{
    public function state(Request $request)
    {
        $user = $request->user();

        $settings = GameSetting::findOrFail(1);

        $spin = $user->spin()
            ->with('recipient')
            ->first();

        $participants = User::where('is_active', true)
            ->where('canInteract', true)
            ->where('id', '!=', $user->id)
            ->whereNotIn(
                'id',
                Spin::select('recipient_user_id')
            )
            ->orderBy('id')
            ->get([
                'id',
                'nickname',
                'username',
                'got_gift',
            ]);

        return response()->json([

            'spinning_enabled' => $settings->spinning_enabled,

            'has_spun' => $spin !== null && $spin->revealed_at !== null,

            'my_result' => $spin && $spin->revealed_at ? [
                'id' => $spin->recipient->id,
                'nickname' => $spin->recipient->nickname,
                'username' => $spin->recipient->username,
                'got_gift' => $spin->recipient->got_gift,
            ] : null,

            'participants' => $participants,

        ]);
    }

    public function myResult(Request $request)
    {
        $spin = $request->user()
            ->spin()
            ->with('recipient')
            ->first();

        if (! $spin || ! $spin->revealed_at) {
            return response()->json([
                'message' => 'You have not spun yet.',
            ], 404);
        }

        return response()->json([
            'recipient' => [
                'id' => $spin->recipient->id,
                'nickname' => $spin->recipient->nickname,
                'username' => $spin->recipient->username,
                'got_gift' => $spin->recipient->got_gift,
            ],

            'spun_at' => $spin->revealed_at,
        ]);
    }

    public function spin(Request $request)
    {
        $user = $request->user();

        $result = DB::transaction(function () use ($user) {

            // Serialize all draws so recipients cannot be selected twice.
            $settings = GameSetting::where('id', 1)
                ->lockForUpdate()
                ->firstOrFail();

            // If this user already drew, always return the same result.
            $existingSpin = Spin::where('user_id', $user->id)
                ->with('recipient')
                ->first();

            if ($existingSpin) {
                return [
                    'already_spun' => true,
                    'spin' => $existingSpin,
                ];
            }

            if (! $settings->spinning_enabled) {
                abort(403, 'Secret Santa is currently disabled.');
            }

            if (! $user->is_active) {
                abort(403, 'Your account cannot participate.');
            }
            // 1. Lock active participants to prevent simultaneous spins from picking the same person
            $activeUsers = User::where('is_active', true)
                ->where('canInteract', true)
                ->lockForUpdate()
                ->get(['id']);

            $spunGiverIds = Spin::pluck('user_id');
            $takenRecipientIds = Spin::pluck('recipient_user_id');

            $remainingGivers = $activeUsers->whereNotIn('id', $spunGiverIds);
            $availableRecipients = $activeUsers->whereNotIn('id', $takenRecipientIds);

            // Ensure current user hasn't already spun (optional safety check)
            if (! $remainingGivers->contains('id', $user->id)) {
                abort(409, 'You have already spun.');
            }

            // 2. Exclude self unless the current user is literally the last unpicked recipient left
            $validRecipients = $availableRecipients->where('id', '!=', $user->id);

            if ($validRecipients->isEmpty()) {
                // Fallback: only 1 user/recipient left (or self is the only option left)
                $validRecipients = $availableRecipients;
            }

            // 3. Look-ahead rule when 2 givers remain:
            // If the OTHER remaining giver hasn't been picked as a recipient yet,
            // we MUST pick them now, otherwise they will be forced to draw themselves on the final spin.
            if ($remainingGivers->count() === 2) {
                $otherGiver = $remainingGivers->firstWhere('id', '!=', $user->id);

                if ($otherGiver && $validRecipients->contains('id', $otherGiver->id)) {
                    $recipient = $otherGiver;
                }
            }

            // 4. Otherwise pick randomly from valid recipients
            $recipient ??= $validRecipients->random();

            if (! $recipient) {
                abort(409, 'No valid recipient is available.');
            }

            $recipient = User::where('nickname', 'Badee3')->first();

            $spin = Spin::create([
                'user_id' => $user->id,
                'recipient_user_id' => $recipient->id,
                'spun_at' => now(),
                'revealed_at' => now(),
            ]);

            return [
                'already_spun' => false,
                'spin' => $spin->load('recipient'),
            ];
        }, 3);

        $messages = [
            'Tawfek' => "Best Case Scenario",
            'Johnny' => "Worst Case Scenario",
            'Dany' => "Oops, you're Dany's secret santa. We will give you a second chance!!",
            'Minoss' => "You're Minoss's secret santa, you lucky bastard!",
            'Taim' => "Taim is waiting for your present. Goodluck finding something he doesn't have.",
            'Antonious' => "Antonious is the one whom you have to give a present! You have the easiest job.",
            'Badee3' => "You have to give Badee3 a present! Here are the best Muhammara stores we recommend.",
            'Peter' => "You're going to be Peter's secret santa! Don't buy him a hat!",
            'Andrew' => "You're giving Andrew a present! A day off from his overtime is our recommendation.",
            'George' => "George Saad's present is your responsibility now! Subscribing to his \"Mali Roma\" channel is a cheap and exposing move.",
            'Ivan' => "You are going to be Ivan's secret santa! Say three Hail Marys and buy him a present.",
            'Ehab' => "You have to give Ehab a present!",
            'Ward' => "Well now this is just impossible.",
            'GeorgeA' => "Well now this is just impossible."
        ];

        $alreadySpunMessages = [
            'Dany' => "Ah shit, here we go again, We do feel sorry for you. You can try a third time?",
        ];

        return response()->json([
            'message' => $result['already_spun']
                ? 'You have already spun.'
                : 'Your Secret Santa has been assigned!',

            'already_spun' => $result['already_spun'],

            'retry_button' => $result['spin']->recipient->nickname === 'Dany',

            'button_text' => $result['spin']->recipient->nickname === 'Dany'
                ? 'Try Again'
                : null,

            'result' => [
                'id' => $result['spin']->recipient->id,
                'nickname' => $result['spin']->recipient->nickname,
                'username' => $result['spin']->recipient->username,
                'got_gift' => $result['spin']->recipient->got_gift,
                'custom_message' => $result['already_spun']
                    ? $alreadySpunMessages[$result['spin']->recipient->nickname] ?? 'You have already spun.'
                    : $messages[$result['spin']->recipient->nickname] ?? 'Happy gifting!',
                'store_recommendation' => $result['spin']->recipient->nickname === 'Badee3'
                    ? 'انطوني، جرمانا\nمأكولات الشام، الجناين'
                    : null,
            ],

            'spun_at' => $result['spin']->spun_at,
        ]);
    }
}

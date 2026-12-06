<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\GameController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:15,1');

Route::get('/get-usernames', function () {
    return response()->json([
        'success' => true,
        'usernames' => \App\Models\User::where('is_active', true)
            ->get(['username'])
            ->pluck('username'),
    ]);
});

Route::middleware(['auth:sanctum', 'active'])->group(function () {
    Route::put('/seen-message', function (Request $request) {
        $user = $request->user();
        $user->seen_message = true;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Message marked as seen.',
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'nickname' => $user->nickname,
                'got_gift' => $user->got_gift,
                'message' => $user->message,
                'seen_message' => $user->seen_message,
            ],
        ]);
    });

    Route::put('/call', function () {
        $user = auth()->user();
        $user->hasCalled = true;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'User has called successfully.',
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'nickname' => $user->nickname,
                'got_gift' => $user->got_gift,
                'message' => $user->message,
                'seen_message' => $user->seen_message,
                'hasCalled' => $user->hasCalled,
            ],
        ]);
    });
});

Route::middleware(['auth:sanctum', 'active'])->post('/logout', [AuthController::class, 'logout']);

Route::middleware(['auth:sanctum', 'active', 'interact', 'kickout', 'restaurants'])->group(function () {


    Route::post('/send-essay', function () {
        abort_unless(auth()->user()->nickname == 'Peter', 403, 'Unauthorized');
        abort_if(str_word_count(request('text')) < 200, 400, 'Text must be at least 200 words long.');
        App\Models\Essay::create([
            'question' => request('question'),
            'text' => request('text'),
        ]);
        return response()->json([
            'success' => true,
            'message' => 'Essay submitted successfully.',
        ]);
    });

    Route::middleware('auth:sanctum')->group(function () {

        Route::get('/unreviewed-users', function () {
            $reviewedUserIds = \App\Models\Opinion::where('user_id', auth()->user()->id)
                ->pluck('reviewed_user_id')
                ->toArray();

            $unreviewedUsers = User::where('is_active', true)
                ->where('id', '!=', auth()->user()->id)
                ->whereNotIn('id', $reviewedUserIds)
                ->get(['id', 'nickname', 'username']);

            return response()->json([
                'success' => true,
                'unreviewed_users' => $unreviewedUsers,
            ]);
        });

        Route::post('/send-opinions', function (Request $request) {

            abort_unless(auth()->user()->nickname == 'Taim', 403, 'Unauthorized');

            $validated = $request->validate([
                'opinions' => ['required', 'array', 'min:1'],
                'opinions.*.user_id' => ['required', 'integer', 'exists:users,id'],
                'opinions.*.review' => ['required', 'string', 'max:2000'],
                'opinions.*.rating' => ['required', 'integer', 'min:1', 'max:5'],
            ]);

            foreach ($validated['opinions'] as $opinion) {
                App\Models\Opinion::create([
                    'user_id' => $request->user()->id,
                    'reviewed_user_id' => $opinion['user_id'],
                    'review' => $opinion['review'],
                    'rating' => $opinion['rating'],
                ]);
            }

            return response()->json([
                'message' => 'Opinions submitted successfully.',
            ], 201);
        });
    });

    // Regular user endpoints.
    Route::get('/app-state', [GameController::class, 'state']);

    Route::get('/my-result', [GameController::class, 'myResult']);

    Route::post('/spin', [GameController::class, 'spin']);

    Route::put('/kick', function (Request $request) {
        $users = \App\Models\User::where('is_active', true)
            ->wherenot('remember_token', null)
            ->where('canInteract', true)
            ->get(['id', 'nickname', 'username']);

        if ($users->contains('nickname', "Dany")) {

            $user = User::where('nickname', "Dany")->first();

            $user->message = 'You have been kicked out by ' . auth()->user()->nickname . '.';
            $user->seen_message = false;
            $user->save();

            return response()->json([
                'success' => true,
                'message' => 'User has been kicked out successfully.',
            ]);
        }
        $user = User::findOrFail($request->input('user_id'));

        $user->message = 'You have been kicked out by ' . auth()->user()->nickname . '.';
        $user->seen_message = false;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'User has been kicked out successfully.',
        ]);
    });

    Route::get('/me', function (Request $request) {
        return response()->json([
            'user' => [
                'id' => $request->user()->id,
                'username' => $request->user()->username,
                'nickname' => $request->user()->nickname,
                'got_gift' => $request->user()->got_gift,
                'message' => $request->user()->message,
                'seen_message' => $request->user()->seen_message,
            ],
        ]);
    });

    Route::put('/toggle', function (Request $request) {
        $user = $request->user();
        $user->got_gift = !$user->got_gift;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'User status toggled successfully.',
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'nickname' => $user->nickname,
                'got_gift' => $user->got_gift,
            ],
        ]);
    });

    Route::get('/users', function () {
        return response()->json([
            'success' => true,
            'users' => \App\Models\User::where('is_active', true)
                ->whereNotIn('id', [auth()->user()->id])
                ->get(['id', 'nickname', 'username', 'got_gift']),
        ]);
    });

    Route::get('/live-users', function () {
        $users = \App\Models\User::where('is_active', true)
            ->wherenot('remember_token', null)
            ->whereNotIn('id', [auth()->user()->id])
            ->where('canInteract', true)
            ->where('message', '!=', null)
            ->where('seen_message', true)
            ->get(['id', 'nickname', 'username']);

        return response()->json([
            'success' => true,
            'users' => $users,
            'user_count' => $users->count() + 1
        ]);
    });

    // Administrator endpoints.
    Route::middleware('admin')->prefix('admin')->group(function () {

        Route::patch('/spinning', [AdminController::class, 'updateSpinning']);

        Route::get('/spins', [AdminController::class, 'spins']);

        Route::get('/users', [AdminController::class, 'users']);
    });
});

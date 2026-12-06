<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class InteractMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if(auth()->user() && !auth()->user()->canInteract) {
            return response()->json([
                'success' => false,
                'message' => 'You are not allowed to interact with the system.',
            ], 403);
        }

        return $next($request);
    }
}

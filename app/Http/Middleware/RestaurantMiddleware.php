<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RestaurantMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ((auth()->user()->username == 'Andrew' || auth()->user()->username == 'ArakAddict') && !auth()->user()->hasCalled) {
            return response()->json([
                'message' => 'يتوجب منك طلب وجبات لكامل الشلة قبل الاستمرار، عبر وكيلنا الحصري.',
                'restaurants' => [
                    [
                        'name' => 'برايف بانز',
                        'address' => 'ساحة الروضة',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'أهل الكرم',
                        'address' => 'شارع الروضة',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'The Well Stacked Pizza Co. and Pizza This...',
                        'address' => 'Opposite of Old Reece\'s Barber Shop, Los Santos, San Andreas',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'Pauli\'s Diner',
                        'address' => 'Grand Avenue, Miagani Island, Gotham City (Arkham City), New Jersey, United States',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'مأكولات الشام',
                        'address' => 'اول جرمانا',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'الدمشقي',
                        'address' => 'ساحة الكرامة',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'مأكولات التاج',
                        'address' => 'ساحة السيوف',
                        'phone' => '+963958763775'
                    ],
                    [
                        'name' => 'أنطوني',
                        'address' => 'اول ما تطلع من ساحة الروضة، تاني حارة على ايدك اليمين',
                        'phone' => '+963958763775'
                    ],
                ],
            ], 403);
        } else {
            return $next($request);
        }
    }
}

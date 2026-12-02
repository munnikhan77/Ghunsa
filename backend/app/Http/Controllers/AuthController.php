<?php

namespace App\Http\Controllers;

use App\Models\User;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use YajTech\Crud\Helper\ApiResponse;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        try {
            $request->validate([
                'username' => 'required|string',
                'password' => 'required|string',
            ]);

            $credential = $request->username;
            $user = User::where('email', $credential)
                ->orWhere('username', $credential)
                ->first();

            if (! $user || ! Hash::check($request->password, $user->password)) {
                return ApiResponse::errorResponse('Invalid credentials', 401);
            }

            $token = $user->createToken('auth_token')->plainTextToken;

            return ApiResponse::successData($token, 'Login successful');
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function logout(Request $request): JsonResponse
    {
        try {
            $request->user()->currentAccessToken()->delete();

            return ApiResponse::success('Logged out successfully');
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function profile(Request $request): JsonResponse
    {
        try {
            $user = $request->user();

            return ApiResponse::successData($this->formatUser($user));
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function updateProfile(Request $request): JsonResponse
    {
        try {
            $user = $request->user();

            $request->validate([
                'name' => 'sometimes|string|max:255',
                'username' => 'sometimes|string|max:255|unique:users,username,' . $user->id,
                'mobile_no' => 'sometimes|string|max:20',
                'photo' => 'sometimes|file|image|max:2048',
            ]);

            $data = $request->only(['name', 'username', 'mobile_no']);

            if ($request->hasFile('photo')) {
                if ($user->photo) {
                    Storage::disk('public')->delete($user->photo);
                }
                $path = $request->file('photo')->store('profiles', 'public');
                $data['photo'] = $path;
            }

            $user->update($data);
            $user->refresh();

            return ApiResponse::successData($this->formatUser($user), 'Profile updated');
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function permissions(Request $request): JsonResponse
    {
        try {
            $perms = $request->user()->getAllPermissions()->pluck('name')->values();

            return ApiResponse::successData($perms);
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function changePassword(Request $request): JsonResponse
    {
        try {
            $request->validate([
                'current_password' => 'required|string',
                'password' => 'required|string|min:8|confirmed',
            ]);

            $user = $request->user();

            if (! Hash::check($request->current_password, $user->password)) {
                return ApiResponse::errorResponse('Current password is incorrect', 422);
            }

            $user->update(['password' => Hash::make($request->password)]);

            return ApiResponse::success('Password changed successfully');
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        try {
            $request->validate(['email' => 'required|email|exists:users,email']);

            $token = Str::random(64);

            DB::table('password_reset_tokens')->updateOrInsert(
                ['email' => $request->email],
                ['token' => Hash::make($token), 'created_at' => now()]
            );

            // In production, send email with reset link containing $token
            // For now, return token directly for development convenience
            return ApiResponse::successData(['token' => $token], 'Password reset token generated');
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    public function verifyForgotPassword(Request $request): JsonResponse
    {
        try {
            $request->validate([
                'email' => 'required|email',
                'token' => 'required|string',
                'password' => 'required|string|min:8|confirmed',
            ]);

            $record = DB::table('password_reset_tokens')
                ->where('email', $request->email)
                ->first();

            if (! $record || ! Hash::check($request->token, $record->token)) {
                return ApiResponse::errorResponse('Invalid or expired reset token', 422);
            }

            if (now()->diffInMinutes($record->created_at) > 60) {
                return ApiResponse::errorResponse('Reset token has expired', 422);
            }

            User::where('email', $request->email)->update([
                'password' => Hash::make($request->password),
            ]);

            DB::table('password_reset_tokens')->where('email', $request->email)->delete();

            return ApiResponse::success('Password reset successfully');
        } catch (Exception $e) {
            return ApiResponse::onException($e);
        }
    }

    private function formatUser(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'username' => $user->username,
            'email' => $user->email,
            'mobile_no' => $user->mobile_no,
            'photo' => $user->photo ? asset('storage/' . $user->photo) : null,
            'is_owner' => $user->is_owner,
            'permissions' => $user->getAllPermissions()->pluck('name')->values(),
            'created_at' => $user->created_at,
        ];
    }
}

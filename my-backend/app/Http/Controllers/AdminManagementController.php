<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class AdminManagementController extends Controller
{
    /**
     * List all administrator accounts.
     */
    public function index()
    {
        $admins = User::where('role', 'admin')
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'email',
                'role',
                'approved_at',
                'email_verified_at',
                'created_at',
            ]);

        return response()->json([
            'success' => true,
            'admins' => $admins,
        ]);
    }

    /**
     * Delete an administrator account.
     */
    public function destroy(Request $request, $id)
    {
        if ((int) $request->user()->id === (int) $id) {
            return response()->json([
                'message' => 'You cannot delete your own account.',
            ], 403);
        }

        $result = DB::transaction(function () use ($id) {
            $admin = User::where('id', $id)
                ->lockForUpdate()
                ->first();

            if (!$admin) {
                return [
                    'status' => 404,
                    'message' => 'Administrator account not found.',
                ];
            }

            if ($admin->role !== 'admin') {
                return [
                    'status' => 403,
                    'message' => 'Only standard administrator accounts can be deleted.',
                ];
            }

            DB::table('sessions')
                ->where('user_id', $admin->id)
                ->delete();

            DB::table('password_reset_tokens')
                ->where('email', $admin->email)
                ->delete();

            $admin->delete();

            return [
                'status' => 200,
                'message' => 'Administrator account deleted successfully.',
            ];
        });

        return response()->json([
            'success' => $result['status'] === 200,
            'message' => $result['message'],
        ], $result['status']);
    }
}
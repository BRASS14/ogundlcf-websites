<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use RuntimeException;

class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        $name = env('SUPER_ADMIN_NAME');
        $email = strtolower(trim(env('SUPER_ADMIN_EMAIL', '')));
        $password = env('SUPER_ADMIN_PASSWORD');

        if (!$name || !$email || !$password) {
            throw new RuntimeException(
                'Please configure SUPER_ADMIN_NAME, SUPER_ADMIN_EMAIL and SUPER_ADMIN_PASSWORD in your .env file.'
            );
        }

        if (strlen($password) < 12) {
            throw new RuntimeException(
                'The Super Admin password must contain at least 12 characters.'
            );
        }

        $user = User::firstOrNew([
            'email' => $email,
        ]);

        $user->name = $name;
        $user->password = $password;
        $user->role = 'super_admin';
        $user->approved_at = now();
        $user->email_verified_at = now();

        $user->save();

        $this->command->info(
            'Super Admin account created or updated successfully.'
        );
    }
}

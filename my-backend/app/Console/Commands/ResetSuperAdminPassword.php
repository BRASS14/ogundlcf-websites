<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class ResetSuperAdminPassword extends Command
{
    protected $signature = 'app:reset-super-admin-password';

    protected $description = 'Reset the initial Super Admin password';

    public function handle(): int
    {
        $user = User::where('id', 1)
            ->where('role', 'super_admin')
            ->first();

        if (!$user) {
            $this->error('Super Admin account not found.');

            return self::FAILURE;
        }

        $this->info('Reset password for: ' . $user->email);

        $password = $this->secret('Enter your new password');

        if (!$password || strlen($password) < 12) {
            $this->error('Password must contain at least 12 characters.');

            return self::FAILURE;
        }

        $confirmation = $this->secret('Confirm your new password');

        if (!hash_equals($password, $confirmation)) {
            $this->error('Passwords do not match.');

            return self::FAILURE;
        }

        $user->password = Hash::make($password);
        $user->save();

        $this->newLine();
        $this->info('Super Admin password reset successfully.');

        return self::SUCCESS;
    }
}

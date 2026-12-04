<?php
namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AddSuperAdmin extends Command
{
    protected $signature = 'admin:add-super-admin';

    protected $description = 'Create an additional Super Admin account';

    public function handle(): int
    {
        $name = $this->ask('Enter the Super Admin name');
        $email = Str::lower(trim($this->ask('Enter the Super Admin email')));

        if (User::where('email', $email)->exists()) {
            $this->error('A user with this email already exists.');
            return self::FAILURE;
        }

        $password = $this->secret('Enter a password (minimum 12 characters)');

        if (!$password || strlen($password) < 12) {
            $this->error('Password must be at least 12 characters.');
            return self::FAILURE;
        }

        $confirmation = $this->secret('Confirm the password');

        if ($password !== $confirmation) {
            $this->error('Passwords do not match.');
            return self::FAILURE;
        }

        DB::transaction(function () use ($name, $email, $password) {
            User::create([
                'name' => $name,
                'email' => $email,
                'password' => Hash::make($password),
                'role' => 'super_admin',
                'approved_at' => now(),
                'email_verified_at' => now(),
            ]);
        });

        $this->info('Additional Super Admin created successfully.');

        return self::SUCCESS;
    }
}
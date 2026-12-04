<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class CreateSuperAdmin extends Command
{
    protected $signature = 'app:create-super-admin';

    protected $description = 'Create the initial Super Admin account';

    public function handle(): int
    {
        $this->info('DLCF Website - Initial Super Admin Setup');
        $this->newLine();

        // Prevent duplicate initial Super Admin creation.
        if (User::where('role', 'super_admin')->exists()) {
            $this->error(
                'A Super Admin account already exists. Setup cancelled.'
            );

            return self::FAILURE;
        }

        // Collect account details.
        $name = trim($this->ask('Enter Super Admin full name'));
        $email = strtolower(trim($this->ask('Enter Super Admin email')));

        // Validate name and email.
        $validator = Validator::make(
            [
                'name' => $name,
                'email' => $email,
            ],
            [
                'name' => ['required', 'string', 'max:255'],
                'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            ]
        );

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->error($error);
            }

            return self::FAILURE;
        }

        // Request password without displaying it.
        $password = $this->secret('Enter Super Admin password');

        if (!$password) {
            $this->error('Password cannot be empty.');

            return self::FAILURE;
        }

        $passwordConfirmation = $this->secret(
            'Confirm Super Admin password'
        );

        if (!hash_equals($password, $passwordConfirmation)) {
            $this->error('Passwords do not match.');

            return self::FAILURE;
        }

        if (strlen($password) < 12) {
            $this->error(
                'Password must contain at least 12 characters.'
            );

            return self::FAILURE;
        }

        // Create the initial Super Admin atomically.
        try {
            DB::transaction(function () use ($name, $email, $password) {

                // Recheck inside the transaction.
                if (User::where('role', 'super_admin')
                    ->lockForUpdate()
                    ->exists()) {
                    throw new \RuntimeException(
                        'A Super Admin account already exists.'
                    );
                }

                $user = new User();

                $user->name = $name;
                $user->email = $email;
                $user->password = Hash::make($password);
                $user->role = 'super_admin';
                $user->approved_at = now();
                $user->email_verified_at = now();

                $user->save();
            });

            $this->newLine();
            $this->info('Super Admin account created successfully.');
            $this->line('Name: ' . $name);
            $this->line('Email: ' . $email);
            $this->line('Role: Super Admin');
            $this->line('Approval: Approved');
            $this->line('Email verification: Verified');

            return self::SUCCESS;

        } catch (\Throwable $exception) {
            report($exception);

            $this->error(
                'Unable to create Super Admin. Check your database configuration.'
            );

            return self::FAILURE;
        }
    }
}

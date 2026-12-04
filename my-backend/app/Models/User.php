<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements MustVerifyEmail
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * Mass assignable attributes.
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * Hidden attributes.
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Attribute casting.
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'approved_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Check whether the user has an administrator role.
     */
    public function isAdmin(): bool
    {
        return in_array($this->role, [
            'admin',
            'super_admin',
        ], true);
    }

    /**
     * Check whether the user is a Super Admin.
     */
    public function isSuperAdmin(): bool
    {
        return $this->role === 'super_admin';
    }

    /**
     * Check whether the administrator is approved.
     */
    public function isApproved(): bool
    {
        return $this->isAdmin()
            && $this->approved_at !== null;
    }

    /**
     * Check whether the administrator can access the dashboard.
     */
    public function canAccessAdmin(): bool
    {
        return $this->isApproved()
            && $this->hasVerifiedEmail();
    }
}

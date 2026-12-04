<?php

namespace App\Mail;

use App\Models\AdminRegistration;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminRegistrationMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public AdminRegistration $registration
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New DLCF Administrator Registration Request'
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-registration',
            with: [
                'registration' => $this->registration,
            ]
        );
    }
}

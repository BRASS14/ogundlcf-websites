
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>New Administrator Registration</title>
</head>
<body style="font-family: Arial, sans-serif; background: #f4f4f4; padding: 20px;">

    <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 30px; border-radius: 8px;">

        <h2 style="color: #14532d;">
            DLCF Administrator Registration
        </h2>

        <p>Hello Super Admin,</p>

        <p>
            A new administrator registration request has been submitted.
        </p>

        <h3>Applicant Information</h3>

        <p>
            <strong>Name:</strong>
            {{ $registration->name }}
        </p>

        <p>
            <strong>Email:</strong>
            {{ $registration->email }}
        </p>

        <p>
            <strong>Application Status:</strong>
            Pending Review
        </p>

        <p>
            Please log in to the DLCF administration dashboard
            to review this application.
        </p>

        <p style="color: #666;">
            This is an automated notification from the DLCF website.
        </p>

    </div>

</body>
</html>

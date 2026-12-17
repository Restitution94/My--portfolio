<?php
require_once 'config/database.php';

$errors = [];
$success = false;
$full_name = $email = $subject = $message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $full_name = trim($_POST['full_name'] ?? '');
    $email     = trim($_POST['email'] ?? '');
    $subject   = trim($_POST['subject'] ?? '');
    $message   = trim($_POST['message'] ?? '');

    // Validate the submitted data
    if ($full_name === '' || strlen($full_name) > 100) {
        $errors[] = 'Please enter your full name (up to 100 characters).';
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 150) {
        $errors[] = 'Please enter a valid email address.';
    }
    if ($subject === '' || strlen($subject) > 150) {
        $errors[] = 'Please enter a subject (up to 150 characters).';
    }
    if ($message === '' || strlen($message) > 5000) {
        $errors[] = 'Please enter a message (up to 5000 characters).';
    }

    // Save to the database if everything is valid
    if (empty($errors)) {
        $saved = false;

        if ($conn !== null) {
            $stmt = $conn->prepare(
                'INSERT INTO messages (full_name, email, subject, message) VALUES (?, ?, ?, ?)'
            );
            if ($stmt) {
                $stmt->bind_param('ssss', $full_name, $email, $subject, $message);
                $saved = $stmt->execute();
                $stmt->close();
            }
        }

        if ($saved) {
            $success = true;
            $full_name = $email = $subject = $message = '';
        } else {
            $errors[] = 'Sorry, your message could not be sent right now. Please try again later.';
        }
    }
}
?>
<?php include 'includes/header.php'; ?>
<?php $page_class = 'has-bg'; ?>
<section class="page-section">
    <h2 class="section-title">Contact Me</h2>

    <div class="contact-box">
        <p class="contact-intro">
            Have a question or want to work together? Fill in the form below
            and I will get back to you.
        </p>

        <?php if ($success): ?>
            <div class="alert alert-success">Thank you! Your message has been sent.</div>
        <?php endif; ?>

        <?php if (!empty($errors)): ?>
            <div class="alert alert-error">
                <ul>
                    <?php foreach ($errors as $error): ?>
                        <li><?php echo htmlspecialchars($error); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <form method="post" action="contact.php" id="contactForm">
            <div class="form-group">
                <label for="full_name">Full Name</label>
                <input type="text" id="full_name" name="full_name" maxlength="100"
                       value="<?php echo htmlspecialchars($full_name); ?>" required>
            </div>

            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" maxlength="150"
                       value="<?php echo htmlspecialchars($email); ?>" required>
            </div>

            <div class="form-group">
                <label for="subject">Subject</label>
                <input type="text" id="subject" name="subject" maxlength="150"
                       value="<?php echo htmlspecialchars($subject); ?>" required>
            </div>

            <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" name="message" rows="6" required><?php echo htmlspecialchars($message); ?></textarea>
            </div>

            <button type="submit" class="btn">Send Message</button>
        </form>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
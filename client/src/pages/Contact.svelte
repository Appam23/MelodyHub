<script>
  import '../styles/contact.css';

  let isSending = $state(false);
  let feedback = $state('');
  let isSuccess = $state(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    isSending = true;
    feedback = '';
    isSuccess = false;

    try {
      const response = await fetch(
        'http://localhost:3000/api/contact',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      isSuccess = true;
      feedback = result.message;

      form.reset();

    } catch (error) {
      isSuccess = false;
      feedback = error.message || 'Unable to send your message.';
    } finally {
      isSending = false;
    }
  }
</script>

<section class="contact-hero">

  <span class="contact-label">LET'S CONNECT</span>

  <h1>We'd Love to Hear from You</h1>

  <p>
    Have questions about our courses or need help with
    your musical journey? We're here to help you
    every step of the way.
  </p>

</section>

<section class="contact-main">

  <div class="contact-info">
    <span class="contact-label">CONTACT INFORMATION</span>

    <h2>Get in Touch</h2>

    <p>
      Whether you have questions about our courses,
      need assistance, or want to learn more about
      MelodyHub, we'd love to hear from you.
    </p>

    <div class="contact-details">

      <div class="contact-item">
  <div class="contact-icon email-icon">✉️</div>

  <div>
    <h3>Email Us</h3>

    <a href="mailto:APPAMLEISAN@GMAIL.COM">
      APPAMLEISAN@GMAIL.COM
    </a>

    <p>Course inquiries and support</p>
  </div>
</div>

      <div class="contact-item">
  <div class="contact-icon phone-icon">📞</div>

  <div>
    <h3>Call Us</h3>

    <a href="tel:+12087109432">
      (208) 710-9432
    </a>

    <p>Phone support</p>
  </div>
</div>
      <div class="contact-item">
        <div class="contact-icon hours-icon">🕒</div>

        <div>
          <h3>Business Hours</h3>
          <p>Support availability</p>
        </div>
      </div>

    </div>
  </div>

  <div class="contact-form-card">

    <h2>Send Us a Message</h2>

    <form onsubmit={handleSubmit}>

      <div class="form-group">
        <label for="full-name">Full Name</label>

        <input
          id="full-name"
          name="fullName"
          type="text"
          placeholder="Enter your name"
          autocomplete="name"
          required
        />
      </div>

      <div class="form-group">
        <label for="email">Email Address</label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          autocomplete="email"
          required
        />
      </div>

      <div class="form-group">
        <label for="subject">Subject</label>

        <select id="subject" name="subject" required>
          <option value="">Select a subject</option>
          <option value="general">General Inquiry</option>
          <option value="courses">Course Information</option>
          <option value="technical">Technical Support</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div class="form-group">
        <label for="message">Your Message</label>

        <textarea
          id="message"
          name="message"
          rows="6"
          placeholder="How can we help you?"
          required
        ></textarea>
      </div>

      <button
        type="submit"
        class="contact-submit"
        disabled={isSending}
      >
        {isSending ? 'Sending Message...' : 'Send Message →'}
      </button>

      <div aria-live="polite">
        {#if feedback}
          <p
            class="form-feedback"
            class:success={isSuccess}
            class:error={!isSuccess}
          >
            {feedback}
          </p>
        {/if}
      </div>
    </form>

  </div>

</section>
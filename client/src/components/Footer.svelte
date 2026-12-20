<script>
  import '../styles/footer.css';
  import { courses } from '../data/courses.js';
</script>

<footer class="footer">
  <div class="footer-grid">

    <!-- Brand -->
    <div class="footer-brand">
      <a href="#/" class="footer-logo">
        <img src="/logo.png" alt="" />
        <span>MelodyHub</span>
      </a>

      <p>
        Discover your passion, develop your skills,
        and bring your musical dreams to life.
      </p>
    </div>

    <!-- Quick links -->
    <div class="footer-column">
      <h3>Quick Links</h3>

      <ul>
        <li><a href="#/">Home</a></li>
        <li><a href="#/courses">Courses</a></li>
        <li><a href="#/about">About Us</a></li>
        <li><a href="#/contact">Contact Us</a></li>
      </ul>
    </div>

    <!-- Courses -->
    <div class="footer-column">
      <h3>Our Courses</h3>

      <ul>
        {#each courses as course (course.id)}
          <li>
            <a href={`#/courses/${course.slug}`}>
              {course.title}
            </a>
          </li>
        {/each}
      </ul>
    </div>

    <!-- Get started -->
    <div class="footer-column">
      <h3>Get Started</h3>

      <p>
        Your musical journey begins with a single note.
      </p>

      <a href="#/register" class="footer-btn">
        Join MelodyHub
      </a>
    </div>

  </div>

  <!-- Footer bottom -->
  <div class="footer-bottom">
    <p>
      © {new Date().getFullYear()} MelodyHub.
      All rights reserved.
    </p>

    <div class="footer-legal">
      <a href="#/privacy">Privacy Policy</a>
      <a href="#/terms">Terms of Service</a>
    </div>
  </div>
</footer>
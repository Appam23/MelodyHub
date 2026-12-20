<script>
  import '../styles/dashboard.css';
  import { authClient } from '../lib/auth-client.js';

  const session = authClient.useSession();

  const stats = [
  {
    id: 1,
    title: 'Enrolled Courses',
    value: '0',
    icon: '📚',
    description: 'Your active courses',
    color: '#FFE1DB'
  },
  {
    id: 2,
    title: 'Completed Lessons',
    value: '0',
    icon: '✅',
    description: 'Lessons you have finished',
    color: '#D6F5EF'
  },
  {
    id: 3,
    title: 'Learning Progress',
    value: '0%',
    icon: '📈',
    description: 'Your overall progress',
    color: '#FFF0C5'
  },
  {
    id: 4,
    title: 'Achievements',
    value: '0',
    icon: '🏆',
    description: 'Milestones you have earned',
    color: '#EDE4FF'
  }
];
</script>

{#if $session.isPending}

  <p>Loading your dashboard...</p>

{:else if $session.data?.user}

  <section class="dashboard-section">

    <!-- Dashboard Sidebar -->

    <aside class="dashboard-sidebar">

      <span class="sidebar-label">
        STUDENT PORTAL
      </span>

      <nav aria-label="Dashboard navigation">

        <a href="#/dashboard" class="active" aria-current="page">
          ▦ Dashboard
        </a>

        <a href="#/my-courses">
          📚 My Courses
        </a>

        <a href="#/my-lessons">
          🎵 My Lessons
        </a>

        <a href="#/progress">
          📈 My Progress
        </a>

        <a href="#/achievements">
          🏆 Achievements
        </a>

        <a href="#/settings">
          ⚙ Settings
        </a>

      </nav>

    </aside>

    <!-- Dashboard Main Content -->

    <div class="dashboard-main">

      <!-- Welcome Section -->

      <div class="dashboard-welcome">

        <span class="dashboard-label">
          YOUR MUSICAL JOURNEY
        </span>

        <h1>
          Welcome back, {$session.data.user.name}! 🎵
        </h1>

        <p>
          Ready to continue your musical journey?
        </p>

        <a href="#/courses" class="dashboard-btn">
          Explore Courses →
        </a>

      </div>

      <!-- Dashboard Statistics -->

      <section
        class="dashboard-stats"
        aria-label="Learning statistics"
      >

        {#each stats as stat (stat.id)}

          <article
            class="dashboard-stat-card"
            style:background={stat.color}
          >

            <div class="stat-icon" aria-hidden="true">
              {stat.icon}
            </div>

            <strong class="stat-value">
              {stat.value}
            </strong>

            <h2>{stat.title}</h2>

            <p>{stat.description}</p>

          </article>

        {/each}

      </section>
      <!-- My Courses Section -->

<section class="dashboard-courses">

  <div class="dashboard-courses-heading">

    <div>
      <h2>My Courses</h2>

      <p>Continue your musical education.</p>
    </div>

    <a href="#/my-courses" class="view-all-courses">
      View All →
    </a>

  </div>

  <!-- Empty State -->

  <div class="dashboard-empty">

    <div class="dashboard-empty-icon" aria-hidden="true">
      📚
    </div>

    <h3>No Courses Yet</h3>

    <p>
      You haven't enrolled in any courses yet.
      Discover your passion and start your
      musical journey today.
    </p>

    <a href="#/courses" class="dashboard-btn">
      Discover Courses →
    </a>

  </div>

</section>

<!-- Recent Learning Activity -->

<section class="dashboard-activity">

  <div class="activity-heading">

    <div>
      <h2>Recent Learning Activity</h2>

      <p>Keep track of your musical journey.</p>
    </div>

    <div class="activity-heading-icon" aria-hidden="true">
      📈
    </div>

  </div>

  <div class="activity-empty">

    <div class="activity-empty-icon" aria-hidden="true">
      🕒
    </div>

    <h3>No Recent Activity</h3>

    <p>
      Your learning activities will appear here
      as you begin taking courses and completing lessons.
    </p>

    <a href="#/courses" class="dashboard-btn">
      Start Learning →
    </a>

  </div>

</section>
    </div>

  </section>

{:else}

  <section class="dashboard-access">

    <h2>Please Sign In</h2>

    <p>You must be signed in to access your dashboard.</p>

    <a href="#/login">Sign In →</a>

  </section>

{/if}
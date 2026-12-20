<script>
  import '../styles/features.css';

  const features = [
    {
      id: 1,
      icon: "🎓",
      title: "Expert Instruction",
      description: "Learn from experienced music instructors and develop your musical skills.",
      color: "#FFE1DB"
    },
    {
      id: 2,
      icon: "⏰",
      title: "Learn at Your Own Pace",
      description: "Practice anytime, anywhere, and on your own schedule.",
      color: "#FFF0C5"
    },
    {
      id: 3,
      icon: "📈",
      title: "Track Your Progress",
      description: "Monitor your achievements and celebrate your musical growth.",
      color: "#D6F5EF"
    },
    {
      id: 4,
      icon: "🎵",
      title: "Interactive Lessons",
      description: "Develop your skills through engaging exercises, lessons, and quizzes.",
      color: "#EDE4FF"
    }
  ];
</script>

<section class="features-section">

  <div class="section-heading">
    <span class="section-label">
      LEARN. PRACTICE. GROW.
    </span>

    <h2>Why Choose MelodyHub?</h2>

    <p>Everything you need to grow as a musician.</p>
  </div>

  <div class="features-grid">
    {#each features as feature (feature.id)}
      <article class="feature-card">

        <div
          class="feature-icon"
          style:background={feature.color}
          aria-hidden="true"
        >
          {feature.icon}
        </div>

        <h3>{feature.title}</h3>

        <p>{feature.description}</p>

      </article>
    {/each}
  </div>

</section>
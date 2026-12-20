<script>
  import '../styles/courses.css';
  import { courses } from '../data/courses.js';

  let {
    searchQuery = '',
    selectedCategory = 'all'
  } = $props();

  let filteredCourses = $derived(
    courses.filter(course => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'all' ||
        course.slug === selectedCategory;

      return matchesSearch && matchesCategory;
    })
  );
</script>

<section class="courses-section" id="courses">

  <div class="section-heading">
    <span class="section-label">
      FIND YOUR RHYTHM
    </span>

    <h2>Explore Our Courses</h2>

    <p>
      Choose your passion and begin your musical journey.
    </p>
  </div>

  <div class="courses-grid">
    {#each filteredCourses as course (course.id)}
      <article class="course-card">

        <div
          class="course-image"
          style:background={course.color}
        >
          <img src={course.image} alt={course.title} />
        </div>

        <div class="course-content">
          <h3>{course.title}</h3>

          <p>{course.description}</p>

          <a
            href={`#/courses/${course.slug}`}
            class="course-link"
          >
            Explore Course →
          </a>
        </div>

      </article>
    {:else}
  <div class="no-courses" role="status">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="m8 8 6 6M14 8l-6 6" />
    </svg>

    <h3>No courses found</h3>

    <p>Try a different search term to find your course.</p>
  </div>
{/each}
  </div>

</section>
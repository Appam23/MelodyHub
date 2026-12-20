<script>
  import Courses from '../components/Courses.svelte';
  import '../styles/courses-page.css';

  let searchQuery = $state('');

  let selectedCategory = $state('all');

const categories = [
  { label: 'All Courses', value: 'all' },
  { label: 'Guitar', value: 'guitar' },
  { label: 'Piano', value: 'piano' },
  { label: 'Vocal Training', value: 'vocal-training' },
  { label: 'Music Theory', value: 'music-theory' }
];
</script>

<section class="courses-hero">
  <span class="courses-label">FIND YOUR PASSION</span>

  <h1>Explore Our Music Courses</h1>

  <p>
    Discover your musical potential with engaging lessons
    designed for every skill level. Choose your instrument
    and start your musical journey today.
  </p>
</section>
<div class="course-search">
  <label for="course-search">Find a course</label>

  <div class="search-wrapper">
    <svg
      class="search-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>

    <input
      id="course-search"
      type="search"
      placeholder="Search music courses..."
      bind:value={searchQuery}
    />
  </div>
</div>

<div class="category-filters">
  {#each categories as category (category.value)}
    <button
      type="button"
      class:active={selectedCategory === category.value}
      aria-pressed={selectedCategory === category.value}
      onclick={() => selectedCategory = category.value}
    >
      {category.label}
    </button>
  {/each}
</div>

<Courses {searchQuery} {selectedCategory} />
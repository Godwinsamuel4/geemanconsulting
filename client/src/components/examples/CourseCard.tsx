import CourseCard from '../CourseCard';

export default function CourseCardExample() {
  return (
    <div className="max-w-sm">
      <CourseCard
        title="Digital Marketing Fundamentals"
        description="Learn the essentials of digital marketing including SEO, social media marketing, and analytics to grow your business online."
        duration="8 weeks"
        level="Beginner"
        enrolled={245}
        rating={4.8}
        price="$299"
        category="Marketing"
      />
    </div>
  );
}
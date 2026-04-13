import MainNav from '../components/MainNav';
import PageHeader from '../components/PageHeader';
import BookDetails from '../components/BookDetails';

const About = () => {
  const sampleBook = {
    title: "The Hitchhiker's Guide to the Galaxy",
    description: "A comedic science fiction series created by Douglas Adams.",
    first_publish_date: "1979",
    authors: [{ name: "Douglas Adams" }],
    subjects: ["Science fiction", "Comedy", "Humor"],
    covers: [8261791]
  };

  return (
    <>
      <MainNav />
      <PageHeader 
        text="About" 
        subtext="Sample book display"
      />
      <BookDetails 
        book={sampleBook} 
        workId="OL15173582W" 
        showFavouriteBtn={false} 
      />
    </>
  );
};

export default About;
